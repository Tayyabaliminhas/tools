import ContentToolPage from '../components/ContentToolPage';
import { TextSummarizerTool } from '../components/ContentTools';

export default function TextSummarizerPage() {
  return (
    <ContentToolPage
      title="Text Summarizer"
      description="Summarize long text passages into short, readable summaries instantly."
    >
      <TextSummarizerTool />
    </ContentToolPage>
  );
}
