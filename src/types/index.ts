export type Availability = 'available' | 'unavailable'

export interface Advisor {
  id: number
  name: string
  image: string
  price: number
  callAvailability: Availability
  chatAvailability: Availability
}

export interface AvailabilityUpdate {
  id: number
  callAvailability: Availability
  chatAvailability: Availability
}
