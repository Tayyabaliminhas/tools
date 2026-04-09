import PdfToolPage from '../components/PdfToolPage';
import { PdfToWordTool } from '../components/PdfTools';

export default function PdfToWordPage() {
  return (
    <PdfToolPage
      title="PDF to Word"
      description="Convert PDF documents to editable Word files while preserving layout."
      note="This page is a separate PDF to Word tool component. Add file upload and conversion trigger here."
    >
      <PdfToWordTool />
    </PdfToolPage>
  );
}
