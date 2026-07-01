import { Advisor } from '@/types'
import { Avatar } from './Avatar'
import { ActionButton } from './ActionButton'
import { formatPrice } from '@/utils/formatters'

interface AdvisorCardProps {
  advisor: Advisor
  index: number
}

export function AdvisorCard({ advisor, index }: AdvisorCardProps) {
  return (
    <div
      className="flex items-center gap-5 px-6 py-4 border-b border-border last:border-0
        hover:bg-row-hover first:rounded-t-2xl last:rounded-b-2xl group
        opacity-0 animate-slide-up"
      style={{ animationDelay: `${index * 70}ms`, animationFillMode: 'forwards' }}
    >
      <Avatar src={advisor.image} alt={advisor.name} />

      <div className="flex-1 min-w-0">
        <h2 className="text-brand font-semibold text-base truncate
          group-hover:text-brand-dark transition-colors duration-200">
          {advisor.name}
        </h2>
      </div>

      <div className="flex flex-col items-end gap-2 flex-shrink-0">
        <span className="text-sm font-bold text-ink">
          {formatPrice(advisor.price)}
          <span className="text-ink-muted font-normal text-xs">/min</span>
        </span>
        <ActionButton variant="call" available={advisor.callAvailability === 'available'} />
        <ActionButton variant="chat" available={advisor.chatAvailability === 'available'} />
      </div>
    </div>
  )
}
