import Link from 'next/link';

interface PremiumCalloutProps {
  compact?: boolean;
}

export default function PremiumCallout({ compact = false }: PremiumCalloutProps) {
  return (
    <section className="rounded-lg border border-slate-200 bg-slate-950 p-6 text-white shadow-sm">
      <div className={compact ? '' : 'grid gap-6 md:grid-cols-[1fr_auto] md:items-center'}>
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-cyan-300">Premium</p>
          <h2 className="mt-2 text-2xl font-bold">Work faster with fewer limits</h2>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-300">
            Upgrade for higher file limits, faster processing, no display ads, and priority access to premium tools.
          </p>
        </div>
        <Link
          href="/pricing"
          className="mt-5 inline-flex w-full items-center justify-center rounded-lg bg-cyan-400 px-5 py-3 text-sm font-bold text-slate-950 transition hover:bg-cyan-300 md:mt-0 md:w-auto"
        >
          View Plans
        </Link>
      </div>
    </section>
  );
}
