import Link from 'next/link';

const plans = [
  {
    name: 'Free',
    price: '$0',
    description: 'For quick tasks and casual use.',
    features: ['Standard file limits', 'Display ads', 'Basic tool access'],
  },
  {
    name: 'Pro',
    price: '$9',
    description: 'For regular PDF and content work.',
    features: ['Higher file limits', 'No display ads', 'Premium PDF conversions', 'Priority processing'],
  },
  {
    name: 'Business',
    price: '$19',
    description: 'For teams that need more volume.',
    features: ['Team-friendly usage limits', 'Priority support', 'Advanced tools', 'Usage dashboard'],
  },
];

export default function PricingPage() {
  return (
    <main className="min-h-screen bg-slate-50 px-4 py-10 sm:px-6">
      <div className="mx-auto max-w-7xl">
        <Link href="/" className="text-sm font-semibold text-cyan-700 hover:text-cyan-800">
          Back to Tools Hub
        </Link>

        <header className="mt-8 max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-wide text-cyan-700">Premium Plans</p>
          <h1 className="mt-3 text-4xl font-bold tracking-tight text-slate-950 sm:text-5xl">Choose the plan that fits your workflow</h1>
          <p className="mt-5 text-lg leading-8 text-slate-600">
            Keep the main tools free with AdSense support, then offer premium upgrades for heavier file processing, faster queues, and an ad-free experience.
          </p>
        </header>

        <section className="mt-10 grid gap-6 lg:grid-cols-3">
          {plans.map((plan) => (
            <article key={plan.name} className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
              <h2 className="text-xl font-bold text-slate-950">{plan.name}</h2>
              <p className="mt-4 text-4xl font-bold text-slate-950">
                {plan.price}
                <span className="text-base font-medium text-slate-500">/month</span>
              </p>
              <p className="mt-4 text-sm leading-6 text-slate-600">{plan.description}</p>
              <ul className="mt-6 space-y-3 text-sm text-slate-700">
                {plan.features.map((feature) => (
                  <li key={feature}>- {feature}</li>
                ))}
              </ul>
              <Link
                href="/admin"
                className="mt-8 inline-flex w-full items-center justify-center rounded-lg border border-slate-300 px-4 py-3 text-sm font-bold text-slate-900 transition hover:bg-slate-100"
              >
                Configure Later
              </Link>
            </article>
          ))}
        </section>
      </div>
    </main>
  );
}
