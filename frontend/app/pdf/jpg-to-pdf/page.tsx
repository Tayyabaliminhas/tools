import PdfToolPage from '../components/PdfToolPage';
import { JpgToPdfTool } from '../components/PdfTools';

export default function JpgToPdfPage() {
  return (
    <PdfToolPage
      title="JPG to PDF"
      description="Convert JPG and other image files into a single downloadable PDF document."
      note="This page is a separate JPG-to-PDF tool component. Add image upload and PDF conversion UI here."
    >
      <JpgToPdfTool />
    </PdfToolPage>
  );
}
