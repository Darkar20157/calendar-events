/**
 * Contrato esperado de la base de datos. Cuando exista el proyecto en Supabase, reemplázalo con:
 *   npx supabase gen types typescript --project-id <id> > src/types/database.ts
 */
type Audit = { id: string; created_at: string; updated_at: string }
type Table<Row, Insert> = { Row: Row; Insert: Insert; Update: Partial<Insert>; Relationships: [] }

type CategoryColumns = { name: string; color: string }
type EventColumns = {
  name: string
  event_date: string
  start_time: string
  venue_name: string
  latitude: number | null
  longitude: number | null
  maps_url: string | null
  participation: 'women' | 'men' | 'mixed'
  max_participants: number
  level: 'low' | 'intermediate' | 'advanced' | 'betting'
  category_id: string
}
type ParticipantColumns = { event_id: string; full_name: string }
type LinkColumns = { event_id: string; url: string; title: string; provider: 'drive' | 'mega' }
type MediaColumns = { event_id: string; storage_path: string; file_name: string; mime_type: string; size_bytes: number }

export type Database = {
  public: {
    Tables: {
      event_categories: Table<Audit & CategoryColumns, CategoryColumns>
      events: Table<Audit & EventColumns, EventColumns>
      participants: Table<Audit & ParticipantColumns, ParticipantColumns>
      event_media: Table<Audit & MediaColumns, MediaColumns>
      event_links: Table<Audit & LinkColumns, LinkColumns>
      admin_users: Table<Audit & { user_id: string }, { user_id: string }>
    }
    Views: {
      events_with_counts: { Row: Audit & EventColumns & { participant_count: number }; Relationships: [] }
    }
    Functions: {
      register_participant: { Args: { p_event_id: string; p_full_name: string }; Returns: undefined }
    }
    Enums: Record<never, never>
    CompositeTypes: Record<never, never>
  }
}
