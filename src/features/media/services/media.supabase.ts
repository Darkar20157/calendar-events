import { MEDIA_CONFIG } from '@/app/config/media.config'
import { getSupabase } from '@/lib/supabase/client'
import { toAppError } from '@/lib/supabase/errors'
import type { MediaService } from './media.service'

const bucket = () => getSupabase().storage.from(MEDIA_CONFIG.BUCKET)

export const supabaseMedia: MediaService = {
  async list(eventId) {
    const { data, error } = await getSupabase().from('event_media').select('*').eq('event_id', eventId).order('created_at')
    if (error) throw toAppError(error, 'No pudimos cargar la galería.')
    return data.map((r) => ({
      id: r.id,
      eventId: r.event_id,
      kind: r.mime_type.startsWith('video/') ? 'video' : 'image',
      url: bucket().getPublicUrl(r.storage_path).data.publicUrl,
      downloadUrl: bucket().getPublicUrl(r.storage_path, { download: r.file_name }).data.publicUrl,
      storagePath: r.storage_path,
      fileName: r.file_name,
      mimeType: r.mime_type,
      sizeBytes: r.size_bytes,
      createdAt: r.created_at,
    }))
  },
  async upload(eventId, files) {
    for (const file of files) {
      const extension = file.type.split('/')[1] ?? 'bin'
      const path = `${eventId}/${crypto.randomUUID()}.${extension}`
      const uploaded = await bucket().upload(path, file, { contentType: file.type, upsert: false })
      if (uploaded.error) throw toAppError(uploaded.error, `No pudimos subir ${file.name}.`)
      const { error } = await getSupabase().from('event_media').insert({
        event_id: eventId, storage_path: path, file_name: file.name, mime_type: file.type, size_bytes: file.size,
      })
      if (error) {
        await bucket().remove([path]) // no dejar archivos huérfanos
        throw toAppError(error)
      }
    }
  },
  async remove(item) {
    // Un retiro de contenido debe borrar el archivo: si Storage falla, la fila se conserva para reintentar.
    const removed = await bucket().remove([item.storagePath])
    if (removed.error) throw toAppError(removed.error)
    const { error } = await getSupabase().from('event_media').delete().eq('id', item.id).select('id').single()
    if (error) throw toAppError(error)
  },
}
