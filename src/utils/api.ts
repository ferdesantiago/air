import type { Advisor, AvailabilityUpdate } from '@/types'
import { MOCK_ADVISORS } from '@/utils/mock'

const BASE_URL = 'https://mp30dcc6efca114e1b21.free.beeceptor.com'

type RawObject = Record<string, unknown>

function normalizeAvailability(value: unknown): 'available' | 'unavailable' {
  if (value === true || value === 'available' || value === 'yes') return 'available'
  return 'unavailable'
}

function normalizeAdvisor(raw: RawObject): Advisor {
  return {
    id: Number(raw['id']),
    name: String(raw['name'] ?? ''),
    image: String(raw['image'] ?? raw['avatar'] ?? raw['photo'] ?? ''),
    price: Number(raw['price'] ?? raw['pricePerMinute'] ?? 0),
    callAvailability: normalizeAvailability(raw['callAvailability'] ?? raw['call_availability'] ?? raw['isCallAvailable']),
    chatAvailability: normalizeAvailability(raw['chatAvailability'] ?? raw['chat_availability'] ?? raw['isChatAvailable']),
  }
}

function toRawList(data: unknown): RawObject[] {
  if (Array.isArray(data)) return data as RawObject[]
  if (data !== null && typeof data === 'object') {
    const obj = data as RawObject
    const nested = obj['advisors'] ?? obj['data']
    if (Array.isArray(nested)) return nested as RawObject[]
  }
  return []
}

export async function fetchAdvisors(): Promise<Advisor[]> {
  try {
    const res = await fetch(`${BASE_URL}/advisor-listings`, { cache: 'no-store' })
    if (!res.ok) throw new Error('Failed to fetch advisors')
    const data: unknown = await (res.json() as Promise<unknown>)
    return toRawList(data).map(normalizeAdvisor)
  } catch {
    return MOCK_ADVISORS // comment this line when the real API URL is available
  }
}

export async function fetchAdvisorAvailability(id: number): Promise<AvailabilityUpdate> {
  const res = await fetch(`${BASE_URL}/advisor-availability?id=${id}`)
  if (!res.ok) throw new Error(`Failed to fetch availability for ${id}`)
  const raw: unknown = await (res.json() as Promise<unknown>)
  const obj = raw !== null && typeof raw === 'object' ? (raw as RawObject) : {}
  return {
    id: Number(obj['id'] ?? id),
    callAvailability: normalizeAvailability(obj['callAvailability'] ?? obj['call_availability'] ?? obj['isCallAvailable']),
    chatAvailability: normalizeAvailability(obj['chatAvailability'] ?? obj['chat_availability'] ?? obj['isChatAvailable']),
  }
}
