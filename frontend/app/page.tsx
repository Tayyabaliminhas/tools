import Link from 'next/link';
import AdSlot from './components/AdSlot';
import PremiumCallout from './components/PremiumCallout';
import ToolCard from './components/ToolCard';
import { toolCategories, tools } from './data/tools';

const stats = [
  { value: '15+', label: 'Online tools', description: 'PDF, content, and utilities' },
  { value: '3', label: 'Tool categories', description: 'Organized for fast discovery' },
  { value: 'Pro', label: 'Premium path', description: 'Ad-free upgrades and higher limits' },
];

export default function HomePage() {
  return (
    <main className="min-h-screen bg-slate-50">
      <nav className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4">
          <Link href="/" className="min-w-0">
            <p className="text-lg font-bold text-slate-900">Tools Hub</p>
            <p className="hidden text-xs text-slate-500 sm:block">PDF, content, and utility tools</p>
          </Link>
          <div className="flex flex-wrap justify-end gap-2">
            <Link href="/pdf" className="rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100">
              PDF
            </Link>
            <Link href="/content" className="rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100">
              Content
            </Link>
            <Link href="/utility" className="rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100">
              Utility
            </Link>
            <Link href="/pricing" className="rounded-lg bg-slate-950 px-3 py-2 text-sm font-semibold text-white transition hover:bg-slate-800">
              Premium
            </Link>
          </div>
        </div>
      </nav>

      <div className="mx-auto max-w-7xl px-4 py-10">
        <section className="grid gap-8 lg:grid-cols-[1fr_360px] lg:items-start">
          <div className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
            <p className="text-sm font-semibold uppercase tracking-wide text-cyan-700">Online tools workspace</p>
            <h1 className="mt-4 max-w-4xl text-4xl font-bold tracking-tight text-slate-950 sm:text-5xl">
              Fast tools for PDFs, content, and everyday utilities.
            </h1>
            <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-600">
              Start with free tools supported by AdSense, then upgrade for higher limits, no display ads, and premium conversions.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="/pdf" className="inline-flex items-center justify-center rounded-lg bg-cyan-600 px-6 py-3 text-sm font-bold text-white transition hover:bg-cyan-700">
                Open PDF Tools
              </Link>
              <Link href="/pricing" className="inline-flex items-center justify-center rounded-lg border border-slate-300 px-6 py-3 text-sm font-bold text-slate-900 transition hover:bg-slate-100">
                View Premium Plans
              </Link>
            </div>
          </div>
          <AdSlot label="Homepage top slot" format="rectangle" />
        </section>

        <section className="mt-8 grid gap-4 sm:grid-cols-3">
          {stats.map((stat) => (
            <article key={stat.label} className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
              <p className="text-3xl font-bold text-cyan-700">{stat.value}</p>
              <h2 className="mt-3 text-lg font-bold text-slate-950">{stat.label}</h2>
              <p className="mt-2 text-sm leading-6 text-slate-600">{stat.description}</p>
            </article>
          ))}
        </section>

        <div className="mt-8">
          <AdSlot label="Homepage leaderboard slot" format="leaderboard" />
        </div>

        <section className="mt-12">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="text-3xl font-bold tracking-tight text-slate-950">Popular Tools</h2>
              <p className="mt-2 text-slate-600">Choose a tool and start working right away.</p>
            </div>
            <Link href="/pricing" className="text-sm font-bold text-cyan-700 hover:text-cyan-800">
              Remove ads with Premium
            </Link>
          </div>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {tools.map((tool) => (
              <ToolCard key={tool.title} {...tool} />
            ))}
          </div>
        </section>

        <section className="mt-12 grid gap-6 lg:grid-cols-[1fr_320px]">
          <div>
            <h2 className="text-2xl font-bold text-slate-950">Tool Categories</h2>
            <div className="mt-6 grid gap-6 sm:grid-cols-3">
              {Object.entries(toolCategories).map(([key, category]) => (
                <Link key={key} href={category.href} className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm transition hover:border-cyan-300 hover:shadow-md">
                  <h3 className="text-lg font-bold text-slate-950">{category.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-slate-600">{category.subtitle}</p>
                </Link>
              ))}
            </div>
          </div>
          <AdSlot label="Homepage sidebar slot" format="rectangle" />
        </section>

        <div className="mt-12">
          <PremiumCallout />
        </div>

        <section className="mt-12 rounded-lg border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <h2 className="text-2xl font-bold text-slate-950">Site Readiness Notes</h2>
          <div className="mt-6 grid gap-6 md:grid-cols-3">
            <div>
              <h3 className="font-bold text-slate-900">AdSense</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">Use the ad slots after your account, domain, privacy policy, and content pages are ready.</p>
            </div>
            <div>
              <h3 className="font-bold text-slate-900">Premium</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">Connect plans to checkout, user accounts, and usage limits before taking payments.</p>
            </div>
            <div>
              <h3 className="font-bold text-slate-900">Tools</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">Keep each tool page focused on one job, with clear uploads, outputs, and errors.</p>
            </div>
          </div>
        </section>
      </div>

      <footer className="border-t border-slate-200 bg-slate-950 py-10 text-white">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:grid-cols-3">
          <div>
            <p className="font-bold text-lg">Tools Hub</p>
            <p className="mt-2 text-sm text-slate-400">Useful tools with free and premium access.</p>
          </div>
          <div>
            <p className="font-semibold">Tools</p>
            <div className="mt-3 space-y-2 text-sm text-slate-400">
              <Link href="/pdf" className="block hover:text-white">PDF Tools</Link>
              <Link href="/content" className="block hover:text-white">Content Tools</Link>
              <Link href="/utility" className="block hover:text-white">Utility Tools</Link>
            </div>
          </div>
          <div>
            <p className="font-semibold">Business</p>
            <div className="mt-3 space-y-2 text-sm text-slate-400">
              <Link href="/pricing" className="block hover:text-white">Premium Plans</Link>
              <Link href="/admin" className="block hover:text-white">Admin Portal</Link>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}
