import { demoDb, snapshot } from '@/lib/demo/db'
import type { MediaService } from './media.service'

export const demoMedia: MediaService = {
  async list(eventId) {
    return snapshot(demoDb().media.filter((m) => m.eventId === eventId))
  },
  async upload(eventId, files) {
    for (const file of files) {
      const url = URL.createObjectURL(file)
      demoDb().media.push({
        id: crypto.randomUUID(), eventId, url, downloadUrl: url, storagePath: '',
        kind: file.type.startsWith('video/') ? 'video' : 'image',
        fileName: file.name, mimeType: file.type, sizeBytes: file.size, createdAt: new Date().toISOString(),
      })
    }
  },
  async remove(item) {
    const db = demoDb()
    db.media = db.media.filter((m) => m.id !== item.id)
    if (item.url.startsWith('blob:')) URL.revokeObjectURL(item.url)
  },
}
