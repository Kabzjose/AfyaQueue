export function CardSkeleton({ count = 3 }: { count?: number }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3" role="status" aria-label="Loading">
      {Array.from({ length: count }).map((_, i) => (
        <div
          key={i}
          className="animate-pulse rounded-2xl border border-[#E5EAF0] bg-white p-5 space-y-3"
        >
          <div className="h-3.5 w-24 rounded bg-[#E5EAF0]" />
          <div className="h-10 w-32 rounded bg-[#E5EAF0]" />
          <div className="h-3 w-40 rounded bg-[#E5EAF0]" />
        </div>
      ))}
    </div>
  );
}

export function TableSkeleton({ rows = 5 }: { rows?: number }) {
  return (
    <div
      className="animate-pulse overflow-hidden rounded-2xl border border-[#E5EAF0] bg-white"
      role="status"
      aria-label="Loading table"
    >
      <div className="border-b border-[#E5EAF0] bg-[#F5F7FA] px-5 py-3.5">
        <div className="h-3.5 w-48 rounded bg-[#E5EAF0]" />
      </div>
      <div className="divide-y divide-[#E5EAF0]">
        {Array.from({ length: rows }).map((_, i) => (
          <div key={i} className="flex items-center justify-between gap-4 px-5 py-4">
            <div className="space-y-2">
              <div className="h-4 w-36 rounded bg-[#E5EAF0]" />
              <div className="h-3 w-24 rounded bg-[#E5EAF0]" />
            </div>
            <div className="h-7 w-24 rounded-lg bg-[#E5EAF0]" />
          </div>
        ))}
      </div>
    </div>
  );
}
