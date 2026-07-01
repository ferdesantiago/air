'use client'

import { useState, useEffect, useRef, useCallback } from 'react'
import type { Advisor } from '@/types'
import { fetchAdvisors, fetchAdvisorAvailability } from '@/utils/api'

const POLL_INTERVAL_MS = 30_000

export function useAdvisors() {
  const [advisors, setAdvisors] = useState<Advisor[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const advisorsRef = useRef<Advisor[]>([])

  useEffect(() => {
    advisorsRef.current = advisors
  }, [advisors])

  const load = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const data = await fetchAdvisors()
      setAdvisors(data)
    } catch {
      setError('Unable to load advisors. Please check your connection and try again.')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    load()
  }, [load])

  useEffect(() => {
    if (advisors.length === 0) return

    const poll = async () => {
      const current = advisorsRef.current
      if (current.length === 0) return
      try {
        const updates = await Promise.allSettled(
          current.map(a => fetchAdvisorAvailability(a.id))
        )
        setAdvisors(prev =>
          prev.map(advisor => {
            const result = updates.find((_, i) => current[i]?.id === advisor.id)
            if (result?.status === 'fulfilled') {
              return { ...advisor, ...result.value }
            }
            return advisor
          })
        )
      } catch {
        // silent: keep showing last known availability
      }
    }

    const interval = setInterval(poll, POLL_INTERVAL_MS)
    return () => clearInterval(interval)
  }, [advisors.length])

  return { advisors, loading, error, retry: load }
}
