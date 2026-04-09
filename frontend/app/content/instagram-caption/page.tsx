import ContentToolPage from '../components/ContentToolPage';
import { ContentGeneratorTool } from '../components/ContentTools';

export default function InstagramCaptionPage() {
  return (
    <ContentToolPage
      title="Instagram Caption Generator"
      description="Generate attention-grabbing Instagram captions for any post or niche."
    >
      <ContentGeneratorTool kind="caption" />
    </ContentToolPage>
  );
}
