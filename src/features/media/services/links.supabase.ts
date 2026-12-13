import { getSupabase } from '@/lib/supabase/client'
import { toAppError } from '@/lib/supabase/errors'
import { AppError } from '@/lib/utils/errors'
import { detectProvider } from '../schemas/link.schema'
import type { LinksService } from './links.service'

const table = () => getSupabase().from('event_links')

export const supabaseLinks: LinksService = {
  async list(eventId) {
    const { data, error } = await table().select('*').eq('event_id', eventId).order('created_at')
    if (error) throw toAppError(error, 'No pudimos cargar los enlaces.')
    return data.map((r) => ({ id: r.id, eventId: r.event_id, url: r.url, title: r.title, provider: r.provider, createdAt: r.created_at }))
  },
  async add(eventId, { title, url }) {
    const provider = detectProvider(url)
    if (!provider) throw new AppError('Usa un enlace https de Google Drive o MEGA.')
    const { error } = await table().insert({ event_id: eventId, url, title, provider })
    if (error) throw toAppError(error)
  },
  async remove(id) {
    const { error } = await table().delete().eq('id', id).select('id').single()
    if (error) throw toAppError(error)
  },
}
