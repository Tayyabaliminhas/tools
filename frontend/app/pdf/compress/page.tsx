import PdfToolPage from '../components/PdfToolPage';
import { CompressPdfTool } from '../components/PdfTools';

export default function CompressPdfPage() {
  return (
    <PdfToolPage
      title="Compress PDF"
      description="Reduce PDF file size while preserving quality for faster sharing and storage."
      note="This page is a separate PDF tool component for compression control. Add file upload and compression settings here."
    >
      <CompressPdfTool />
    </PdfToolPage>
  );
}
