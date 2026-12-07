export type Participation = 'women' | 'men' | 'mixed'
export type Level = 'low' | 'intermediate' | 'advanced' | 'betting'

export interface SportEvent {
  id: string
  name: string
  /** yyyy-MM-dd */
  date: string
  /** HH:mm */
  time: string
  venueName: string
  latitude: number | null
  longitude: number | null
  mapsUrl: string | null
  participation: Participation
  maxParticipants: number
  level: Level
  categoryId: string
  participantCount: number
}

export type EventInput = Omit<SportEvent, 'id' | 'participantCount'>
