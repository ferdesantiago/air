import { Phone, MessageSquare } from 'lucide-react'

type ButtonVariant = 'call' | 'chat'

interface ActionButtonProps {
  variant: ButtonVariant
  available: boolean
  onClick?: () => void
}

export function ActionButton({ variant, available, onClick }: ActionButtonProps) {
  const Icon = variant === 'call' ? Phone : MessageSquare
  const label = variant === 'call'
    ? (available ? 'CALL NOW' : 'CALL LATER')
    : (available ? 'CHAT NOW' : 'CHAT LATER')

  return (
    <button
      disabled={!available}
      onClick={available ? onClick : undefined}
      className={[
        'flex items-center gap-1.5 px-3.5 py-1.5 rounded text-2xs font-bold tracking-wider',
        'transition-all duration-300 ease-in-out min-w-27 justify-center',
        available
          ? 'bg-brand text-white hover:bg-brand-dark hover:shadow-brand active:scale-95 cursor-pointer'
          : 'bg-disabled text-ink-muted cursor-not-allowed',
      ].join(' ')}
    >
      <Icon size={11} strokeWidth={2.5} />
      {label}
    </button>
  )
}
