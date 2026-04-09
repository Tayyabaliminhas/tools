<?php

require __DIR__.'/../backend/vendor/setasign/fpdf/fpdf.php';

$pdf = new FPDF();
$pdf->AddPage();
$pdf->SetFont('Arial', 'B', 16);
$pdf->Cell(40, 10, 'Ghostscript compression test');
$pdf->Output('F', __DIR__.'/test-input.pdf');
