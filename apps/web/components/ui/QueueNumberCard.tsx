import type { LucideIcon } from 'lucide-react';

export function QueueNumberCard({
  title,
  subtitle,
  ticketNumber,
  patientName,
  statusLabel,
  accent = 'blue',
  icon: Icon,
  pulse = false,
  action,
}: {
  title: string;
  subtitle: string;
  ticketNumber: string | null;
  patientName?: string;
  statusLabel: string;
  accent?: 'blue' | 'teal' | 'green';
  icon: LucideIcon;
  pulse?: boolean;
  action?: React.ReactNode;
}) {
  const styles = {
    blue: {
      topBorder: 'border-t-[#1677E8]',
      badgeBg: 'bg-[#EAF3FF] text-[#1677E8]',
      dot: 'bg-[#1677E8]',
      num: 'text-[#1677E8]',
    },
    teal: {
      topBorder: 'border-t-[#14B8A6]',
      badgeBg: 'bg-[#14B8A6]/10 text-[#0F766E]',
      dot: 'bg-[#14B8A6]',
      num: 'text-[#0F766E]',
    },
    green: {
      topBorder: 'border-t-[#10B981]',
      badgeBg: 'bg-[#10B981]/10 text-[#047857]',
      dot: 'bg-[#10B981]',
      num: 'text-[#047857]',
    },
  }[accent];

  return (
    <div
      className={`flex flex-col justify-between rounded-2xl border border-[#E5EAF0] border-t-4 ${styles.topBorder} bg-white p-5 shadow-2xs`}
    >
      <div>
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#687386]">
              {title}
            </p>
            <p className="mt-0.5 text-sm font-medium text-[#172033]">{subtitle}</p>
          </div>
          <div className={`flex h-9 w-9 items-center justify-center rounded-xl ${styles.badgeBg}`}>
            <Icon className="h-4 w-4" aria-hidden="true" />
          </div>
        </div>

        <div className="mt-4">
          <p className="text-[11px] font-medium uppercase tracking-wider text-[#687386]">
            Queue Number
          </p>
          <p
            className={`mt-1 font-mono text-[44px] font-bold leading-none tracking-tight ${
              ticketNumber ? styles.num : 'text-[#687386]/40'
            }`}
          >
            {ticketNumber ?? '---'}
          </p>
          {patientName && (
            <p className="mt-2 truncate text-sm font-medium text-[#172033]">{patientName}</p>
          )}
        </div>
      </div>

      <div className="mt-5 flex items-center justify-between gap-2 border-t border-[#E5EAF0] pt-3.5">
        <span className="inline-flex items-center gap-2 text-xs font-semibold text-[#172033]">
          <span className="relative flex h-2.5 w-2.5">
            {pulse && ticketNumber && (
              <span
                className={`absolute inline-flex h-full w-full animate-ping rounded-full opacity-75 ${styles.dot}`}
              />
            )}
            <span className={`relative inline-flex h-2.5 w-2.5 rounded-full ${styles.dot}`} />
          </span>
          {statusLabel}
        </span>
        {action}
      </div>
    </div>
  );
}
