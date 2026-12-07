export interface EventCategory {
  id: string
  name: string
  color: string
}
export type CategoryInput = Omit<EventCategory, 'id'>
