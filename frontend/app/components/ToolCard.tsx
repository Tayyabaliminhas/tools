import Link from 'next/link';

interface ToolCardProps {
  title: string;
  description: string;
  href: string;
  premium?: boolean;
}

export default function ToolCard({ title, description, href, premium = false }: ToolCardProps) {
  return (
    <Link
      href={href}
      className="group block rounded-lg border border-slate-200 bg-white p-6 shadow-sm transition duration-300 hover:border-slate-300 hover:shadow-lg"
    >
      <div className="flex items-start justify-between mb-3">
        <h3 className="text-lg font-bold text-slate-900 group-hover:text-blue-600 transition">{title}</h3>
        {premium ? (
          <span className="rounded-full bg-cyan-100 px-3 py-1 text-xs font-bold text-cyan-800">Pro</span>
        ) : (
          <span className="text-sm font-bold text-slate-400">Open</span>
        )}
      </div>
      <p className="text-slate-600 leading-relaxed text-sm mb-4">{description}</p>
      <div className="inline-flex items-center text-blue-600 font-medium group-hover:translate-x-1 transition">
        Use Now
      </div>
    </Link>
  );
}
