import Link from 'next/link';
import AdSlot from '../../components/AdSlot';
import PremiumCallout from '../../components/PremiumCallout';

interface ContentToolPageProps {
  title: string;
  description: string;
  children?: React.ReactNode;
}

export default function ContentToolPage({ title, description, children }: ContentToolPageProps) {
  return (
    <main className="max-w-5xl mx-auto px-4 py-10 sm:px-6">
      <div className="mb-8 flex items-center gap-4 text-sm text-slate-500">
        <Link href="/content" className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-slate-700 shadow-sm hover:bg-slate-50">
          Back to content tools
        </Link>
        <span className="text-slate-400">/</span>
        <span>{title}</span>
      </div>

      <AdSlot label="Tool page top slot" format="leaderboard" />

      <section className="mt-8 rounded-lg border border-slate-200 bg-white p-8 shadow-sm">
        <h1 className="text-4xl font-semibold text-slate-900 mb-4">{title}</h1>
        <p className="text-slate-600 leading-relaxed mb-6">{description}</p>
        {children ?? (
          <div className="rounded-lg border border-dashed border-slate-300 bg-slate-50 p-8 text-slate-500">
            Use this page to surface the content generator UI and prompt controls.
          </div>
        )}
      </section>

      <div className="mt-8">
        <PremiumCallout compact />
      </div>
    </main>
  );
}
