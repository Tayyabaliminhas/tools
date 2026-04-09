import PdfToolPage from '../components/PdfToolPage';
import { MergePdfTool } from '../components/PdfTools';

export default function MergePdfPage() {
  return (
    <PdfToolPage
      title="Merge PDF"
      description="Combine multiple PDF files into one single document. Upload files, reorder pages, and download the merged result."
      note="This page is a separate PDF tool component for merge functionality. Add the upload form and merge action here."
    >
      <MergePdfTool />
    </PdfToolPage>
  );
}
