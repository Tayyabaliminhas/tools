import SectionHeader from '../components/SectionHeader';
import ToolCard from '../components/ToolCard';
import AdSlot from '../components/AdSlot';
import PremiumCallout from '../components/PremiumCallout';
import { getToolsByCategory, toolCategories } from '../data/tools';

const pdfTools = getToolsByCategory('pdf');

export default function PdfIndexPage() {
  return (
    <main className="max-w-7xl mx-auto px-4 py-10 sm:px-6">
      <SectionHeader title={toolCategories.pdf.title} subtitle={toolCategories.pdf.subtitle} />
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {pdfTools.map((tool) => (
          <ToolCard key={tool.title} {...tool} />
        ))}
      </div>
      <div className="mt-10 grid gap-6 lg:grid-cols-[1fr_320px]">
        <PremiumCallout />
        <AdSlot label="PDF tools sidebar slot" format="rectangle" />
      </div>
    </main>
  );
}
