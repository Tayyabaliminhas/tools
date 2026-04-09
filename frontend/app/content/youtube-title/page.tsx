import ContentToolPage from '../components/ContentToolPage';
import { ContentGeneratorTool } from '../components/ContentTools';

export default function YoutubeTitlePage() {
  return (
    <ContentToolPage
      title="YouTube Title Generator"
      description="Generate click-worthy video titles that improve discoverability and engagement."
    >
      <ContentGeneratorTool kind="title" />
    </ContentToolPage>
  );
}
