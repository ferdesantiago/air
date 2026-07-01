export function LoadingSkeleton() {
  return (
    <div className="divide-y divide-border">
      {Array.from({ length: 4 }).map((_, i) => (
        <div key={i} className="flex items-center gap-5 px-6 py-4">
          <div className="w-20 h-20 rounded-full skeleton-pulse flex-shrink-0" />
          <div className="flex-1 space-y-2">
            <div className="h-4 w-32 rounded skeleton-pulse" />
          </div>
          <div className="flex flex-col items-end gap-2">
            <div className="h-4 w-16 rounded skeleton-pulse" />
            <div className="h-8 w-28 rounded skeleton-pulse" />
            <div className="h-8 w-28 rounded skeleton-pulse" />
          </div>
        </div>
      ))}
    </div>
  )
}
