import { getSupabase } from '@/lib/supabase/client'
import { toAppError } from '@/lib/supabase/errors'
import type { ParticipantsService } from './participants.service'

export const supabaseParticipants: ParticipantsService = {
  async list(eventId) {
    const { data, error } = await getSupabase()
      .from('participants')
      .select('id, event_id, full_name, created_at')
      .eq('event_id', eventId)
      .order('created_at')
    if (error) throw toAppError(error, 'No pudimos cargar los inscritos.')
    return data.map((r) => ({ id: r.id, eventId: r.event_id, fullName: r.full_name, createdAt: r.created_at }))
  },
  async register(eventId, fullName) {
    // El cupo y los duplicados se validan dentro de la función, en una sola transacción.
    const { error } = await getSupabase().rpc('register_participant', { p_event_id: eventId, p_full_name: fullName })
    if (error) throw toAppError(error)
  },
  async remove(id) {
    const { error } = await getSupabase().from('participants').delete().eq('id', id).select('id').single()
    if (error) throw toAppError(error)
  },
}
