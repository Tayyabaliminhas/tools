import SectionHeader from '../components/SectionHeader';
import ToolCard from '../components/ToolCard';
import AdSlot from '../components/AdSlot';
import PremiumCallout from '../components/PremiumCallout';
import { getToolsByCategory, toolCategories } from '../data/tools';

const contentTools = getToolsByCategory('content');

export default function ContentIndexPage() {
  return (
    <main className="max-w-7xl mx-auto px-4 py-10 sm:px-6">
      <SectionHeader title={toolCategories.content.title} subtitle={toolCategories.content.subtitle} />
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {contentTools.map((tool) => (
          <ToolCard key={tool.title} {...tool} />
        ))}
      </div>
      <div className="mt-10 grid gap-6 lg:grid-cols-[1fr_320px]">
        <PremiumCallout />
        <AdSlot label="Content tools sidebar slot" format="rectangle" />
      </div>
    </main>
  );
}
