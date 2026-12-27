import type { LucideIcon } from 'lucide-react';

export function StatCard({
  label,
  value,
  sublabel,
  icon: Icon,
  accent = 'blue',
}: {
  label: string;
  value: string | number;
  sublabel?: string;
  icon: LucideIcon;
  accent?: 'blue' | 'teal' | 'green' | 'amber';
}) {
  const accentMap = {
    blue: 'bg-[#EAF3FF] text-[#1677E8]',
    teal: 'bg-[#14B8A6]/10 text-[#14B8A6]',
    green: 'bg-[#10B981]/10 text-[#10B981]',
    amber: 'bg-[#F59E0B]/10 text-[#F59E0B]',
  };

  return (
    <div className="rounded-2xl border border-[#E5EAF0] bg-white p-5 shadow-2xs">
      <div className="flex items-center justify-between gap-3">
        <p className="text-[13px] font-medium text-[#687386]">{label}</p>
        <div
          className={`flex h-9 w-9 items-center justify-center rounded-xl ${accentMap[accent]}`}
        >
          <Icon className="h-4 w-4" aria-hidden="true" />
        </div>
      </div>
      <p className="mt-2 text-2xl font-bold tracking-tight text-[#172033]">{value}</p>
      {sublabel && <p className="mt-1 text-xs text-[#687386]">{sublabel}</p>}
    </div>
  );
}
