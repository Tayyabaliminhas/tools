import ContentToolPage from '../components/ContentToolPage';
import { ContentGeneratorTool } from '../components/ContentTools';

export default function BlogIdeasPage() {
  return (
    <ContentToolPage
      title="Blog Idea Generator"
      description="Generate topic ideas and article outlines for your blog or content channel."
    >
      <ContentGeneratorTool kind="blog" />
    </ContentToolPage>
  );
}
