import PdfToolPage from '../components/PdfToolPage';
import { SplitPdfTool } from '../components/PdfTools';

export default function SplitPdfPage() {
  return (
    <PdfToolPage
      title="Split PDF"
      description="Extract selected pages from a PDF document into separate files."
      note="This page is a separate PDF tool component for split functionality. Add page-range selection and output controls here."
    >
      <SplitPdfTool />
    </PdfToolPage>
  );
}
