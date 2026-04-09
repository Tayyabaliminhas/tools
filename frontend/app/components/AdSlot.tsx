interface AdSlotProps {
  label: string;
  format?: 'leaderboard' | 'rectangle' | 'in-content';
}

const formatClassName = {
  leaderboard: 'min-h-24',
  rectangle: 'min-h-64',
  'in-content': 'min-h-36',
};

export default function AdSlot({ label, format = 'in-content' }: AdSlotProps) {
  return (
    <aside
      aria-label={`${label} advertisement`}
      className={`flex w-full items-center justify-center rounded-lg border border-dashed border-slate-300 bg-slate-100 px-6 py-8 text-center text-sm text-slate-500 ${formatClassName[format]}`}
    >
      <div>
        <p className="font-semibold text-slate-700">Advertisement</p>
        <p className="mt-2">{label}</p>
      </div>
    </aside>
  );
}
