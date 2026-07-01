import { WifiOff, RefreshCw } from 'lucide-react'

interface ErrorStateProps {
  message: string
  onRetry: () => void
}

export function ErrorState({ message, onRetry }: ErrorStateProps) {
  return (
    <div className="flex flex-col items-center justify-center gap-6 py-14 px-8 text-center">
      <div className="relative">
        <div className="w-16 h-16 rounded-2xl bg-error-surface flex items-center justify-center">
          <WifiOff size={28} className="text-error" strokeWidth={1.75} />
        </div>
        <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-error-glow opacity-60 animate-ping" />
      </div>

      <div className="space-y-1.5">
        <p className="text-ink font-semibold text-sm">
          Could not load advisors
        </p>
        <p className="text-ink-muted text-xs max-w-60 leading-relaxed">
          {message}
        </p>
      </div>

      <button
        onClick={onRetry}
        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl
          bg-brand text-white text-sm font-semibold
          hover:bg-brand-dark active:scale-95
          shadow-brand transition-all duration-200"
      >
        <RefreshCw size={14} strokeWidth={2.5} />
        Try again
      </button>
    </div>
  )
}
