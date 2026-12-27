import { AlertCircle, Inbox, Loader2 } from 'lucide-react';

export function LoadingState({ label = 'Loading...' }: { label?: string }) {
  return (
    <div
      role="status"
      aria-live="polite"
      className="flex items-center justify-center gap-2.5 rounded-2xl border border-[#E5EAF0] bg-white p-8 text-sm text-[#687386]"
    >
      <Loader2 className="h-5 w-5 animate-spin text-[#1677E8]" aria-hidden="true" />
      <span>{label}</span>
    </div>
  );
}

export function ErrorBanner({
  message,
  onRetry,
}: {
  message: string;
  onRetry?: () => void;
}) {
  return (
    <div
      role="alert"
      className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#EF4444]/30 bg-[#EF4444]/5 p-4 text-sm text-[#991B1B]"
    >
      <div className="flex items-start gap-2.5">
        <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#EF4444]" aria-hidden="true" />
        <span>{message}</span>
      </div>
      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className="rounded-xl border border-[#EF4444]/30 bg-white px-3 py-1.5 text-xs font-semibold text-[#B91C1C] hover:bg-red-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EF4444]"
        >
          Try again
        </button>
      )}
    </div>
  );
}

export function EmptyState({
  title,
  description,
  action,
}: {
  title: string;
  description?: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-[#E5EAF0] bg-white p-8 text-center">
      <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-full bg-[#F5F7FA] text-[#687386]">
        <Inbox className="h-5 w-5" aria-hidden="true" />
      </div>
      <p className="text-sm font-semibold text-[#172033]">{title}</p>
      {description && <p className="mt-1 max-w-sm text-sm text-[#687386]">{description}</p>}
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}
