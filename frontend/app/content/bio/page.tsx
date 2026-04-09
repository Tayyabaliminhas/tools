import ContentToolPage from '../components/ContentToolPage';
import { ContentGeneratorTool } from '../components/ContentTools';

export default function BioGeneratorPage() {
  return (
    <ContentToolPage
      title="Bio Generator"
      description="Create polished personal or business bios for websites, social profiles, and portfolios."
    >
      <ContentGeneratorTool kind="bio" />
    </ContentToolPage>
  );
}
