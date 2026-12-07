import { MEDIA_CONFIG } from '@/app/config/media.config'
import { getSupabase } from '@/lib/supabase/client'
import { toAppError } from '@/lib/supabase/errors'
import { fromRow, toRow } from './events.mapper'
import type { EventsService } from './events.service'

export const supabaseEvents: EventsService = {
  async list() {
    const { data, error } = await getSupabase().from('events_with_counts').select('*').order('event_date').order('start_time')
    if (error) throw toAppError(error, 'No pudimos cargar los planes.')
    return data.map(fromRow)
  },
  async create(input) {
    const { error } = await getSupabase().from('events').insert(toRow(input))
    if (error) throw toAppError(error)
  },
  async update(id, input) {
    const { error } = await getSupabase().from('events').update(toRow(input)).eq('id', id).select('id').single()
    if (error) throw toAppError(error)
  },
  async remove(id) {
    const client = getSupabase()
    const files = await client.from('event_media').select('storage_path').eq('event_id', id)
    if (files.error) throw toAppError(files.error)
    const { error } = await client.from('events').delete().eq('id', id).select('id').single()
    if (error) throw toAppError(error)
    // Storage no se borra en cascada. Va después: si falla queda un archivo huérfano, no un plan roto.
    if (files.data.length) {
      const removed = await client.storage.from(MEDIA_CONFIG.BUCKET).remove(files.data.map((f) => f.storage_path))
      if (removed.error) console.error('Archivos sin borrar en Storage', removed.error)
    }
  },
}
