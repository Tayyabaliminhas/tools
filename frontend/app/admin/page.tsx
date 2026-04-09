import Link from 'next/link';

const adminCards = [
  { title: 'Customer Management', description: 'View, search, and manage registered customers.', href: '/admin/customers' },
  { title: 'Tool Analytics', description: 'Monitor usage for each tool and feature.', href: '/admin/analytics' },
  { title: 'Premium Plans', description: 'Configure subscription tiers and benefits.', href: '/admin/plans' },
  { title: 'Content Management', description: 'Publish landing page content and promo banners.', href: '/admin/content' },
];

export default function AdminPage() {
  return (
    <main className="max-w-7xl mx-auto px-4 py-8 md:py-16">
      <header className="rounded-lg bg-cyan-50 p-8 md:p-12 mb-12">
        <div className="max-w-4xl">
          <p className="text-blue-600 font-bold uppercase tracking-wider text-sm mb-4">Admin Portal</p>
          <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-6">Manage customers, plans, and site tools from one dashboard.</h1>
          <p className="text-lg md:text-xl leading-relaxed mb-8">Simple admin portal design to support customer management and monetization flows.</p>
          <Link href="/" className="inline-flex items-center justify-center rounded-lg bg-gray-200 px-6 py-3 font-bold text-gray-900 transition-colors hover:bg-gray-300">Return to Home</Link>
        </div>
      </header>

      <section>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {adminCards.map((card) => (
            <Link key={card.title} href={card.href} className="block rounded-lg border border-gray-200 bg-white p-6 transition-all duration-200 hover:border-cyan-300 hover:shadow-lg">
              <h3 className="text-lg font-semibold mb-3">{card.title}</h3>
              <p className="text-gray-600 leading-relaxed">{card.description}</p>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
