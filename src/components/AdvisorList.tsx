'use client'

import { useAdvisors } from '@/hooks/useAdvisors'
import { AdvisorCard } from './AdvisorCard'
import { LoadingSkeleton } from './LoadingSkeleton'
import { ErrorState } from './ErrorState'

export function AdvisorList() {
  const { advisors, loading, error, retry } = useAdvisors()

  if (loading) return <LoadingSkeleton />
  if (error) return <ErrorState message={error} onRetry={retry} />

  if (advisors.length === 0) {
    return (
      <p className="text-center text-ink-subtle py-16 text-sm">
        No advisors available at the moment.
      </p>
    )
  }

  return (
    <div className="divide-y divide-border">
      {advisors.map((advisor, index) => (
        <AdvisorCard key={advisor.id} advisor={advisor} index={index} />
      ))}
    </div>
  )
}
