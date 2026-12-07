import type { Database } from '@/types/database'
import type { EventInput, SportEvent } from '../types'

type Row = Database['public']['Views']['events_with_counts']['Row']

export const fromRow = (row: Row): SportEvent => ({
  id: row.id,
  name: row.name,
  date: row.event_date,
  time: row.start_time.slice(0, 5),
  venueName: row.venue_name,
  latitude: row.latitude,
  longitude: row.longitude,
  mapsUrl: row.maps_url,
  participation: row.participation,
  maxParticipants: row.max_participants,
  level: row.level,
  categoryId: row.category_id,
  participantCount: row.participant_count,
})

export const toRow = (input: EventInput): Database['public']['Tables']['events']['Insert'] => ({
  name: input.name,
  event_date: input.date,
  start_time: input.time,
  venue_name: input.venueName,
  latitude: input.latitude,
  longitude: input.longitude,
  maps_url: input.mapsUrl,
  participation: input.participation,
  max_participants: input.maxParticipants,
  level: input.level,
  category_id: input.categoryId,
})
