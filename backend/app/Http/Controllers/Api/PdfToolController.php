<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Http\Response;
use Illuminate\Support\Facades\File;
use Illuminate\Support\Str;
use Symfony\Component\Process\Exception\ProcessFailedException;
use Symfony\Component\Process\Process;

class PdfToolController extends Controller
{
    public function compress(Request $request): Response
    {
        $data = $request->validate([
            'file' => ['required', 'file', 'mimes:pdf', 'max:51200'],
            'quality' => ['nullable', 'in:screen,ebook,printer,prepress,default'],
        ]);

        $quality = $data['quality'] ?? 'ebook';
        $file = $request->file('file');
        $workDir = storage_path('app/pdf-tools/'.Str::uuid());

        File::ensureDirectoryExists($workDir);

        $inputPath = $workDir.'/input.pdf';
        $outputPath = $workDir.'/compressed.pdf';

        $file->move($workDir, 'input.pdf');

        register_shutdown_function(static function () use ($workDir) {
            File::deleteDirectory($workDir);
        });

        $result = $this->runGhostscriptCompression($inputPath, $outputPath, $quality);

        if (! $result['ok']) {
            return response([
                'message' => 'Server PDF compression needs Ghostscript installed on the backend server.',
                'details' => $result['error'],
            ], 422);
        }

        $originalName = pathinfo($file->getClientOriginalName(), PATHINFO_FILENAME) ?: 'compressed';
        $downloadName = Str::slug($originalName).'-compressed.pdf';

        return response(File::get($outputPath), 200, [
            'Content-Type' => 'application/pdf',
            'Content-Disposition' => 'attachment; filename="'.$downloadName.'"',
            'X-Original-Size' => (string) File::size($inputPath),
            'X-Compressed-Size' => (string) File::size($outputPath),
        ]);
    }

    /**
     * @return array{ok: bool, error: string}
     */
    private function runGhostscriptCompression(string $inputPath, string $outputPath, string $quality): array
    {
        $binaries = array_values(array_filter([
            env('GHOSTSCRIPT_BINARY'),
            'gswin64c',
            'gswin32c',
            'gs',
        ]));

        $lastError = 'Ghostscript binary was not found.';

        foreach ($binaries as $binary) {
            $process = new Process([
                $binary,
                '-sDEVICE=pdfwrite',
                '-dCompatibilityLevel=1.4',
                '-dPDFSETTINGS=/'.$quality,
                '-dNOPAUSE',
                '-dQUIET',
                '-dBATCH',
                '-dDetectDuplicateImages=true',
                '-dCompressFonts=true',
                '-dSubsetFonts=true',
                '-sOutputFile='.$outputPath,
                $inputPath,
            ]);

            $process->setTimeout(120);

            try {
                $process->mustRun();
            } catch (ProcessFailedException $exception) {
                $lastError = trim($exception->getMessage());
                continue;
            } catch (\Throwable $exception) {
                $lastError = trim($exception->getMessage());
                continue;
            }

            if (File::exists($outputPath) && File::size($outputPath) > 0) {
                return ['ok' => true, 'error' => ''];
            }

            $lastError = 'Ghostscript finished without creating a valid output file.';
        }

        return ['ok' => false, 'error' => $lastError];
    }
}
