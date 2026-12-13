import { demoDb, saveDemo, snapshot } from '@/lib/demo/db'
import { AppError } from '@/lib/utils/errors'
import { detectProvider } from '../schemas/link.schema'
import type { LinksService } from './links.service'

export const demoLinks: LinksService = {
  async list(eventId) {
    return snapshot(demoDb().links.filter((l) => l.eventId === eventId))
  },
  async add(eventId, { title, url }) {
    const provider = detectProvider(url)
    if (!provider) throw new AppError('Usa un enlace https de Google Drive o MEGA.')
    demoDb().links.push({ id: crypto.randomUUID(), eventId, url, title, provider, createdAt: new Date().toISOString() })
    saveDemo()
  },
  async remove(id) {
    const db = demoDb()
    db.links = db.links.filter((l) => l.id !== id)
    saveDemo()
  },
}
