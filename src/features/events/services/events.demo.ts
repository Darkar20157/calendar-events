import { demoDb, saveDemo, snapshot } from '@/lib/demo/db'
import { AppError } from '@/lib/utils/errors'
import { compareByDate } from '../types/status'
import type { EventsService } from './events.service'

const countFor = (eventId: string) => demoDb().participants.filter((p) => p.eventId === eventId).length

export const demoEvents: EventsService = {
  async list() {
    return snapshot(demoDb().events)
      .map((e) => ({ ...e, participantCount: countFor(e.id) }))
      .sort(compareByDate)
  },
  async create(input) {
    demoDb().events.push({ id: crypto.randomUUID(), participantCount: 0, ...input })
    saveDemo()
  },
  async update(id, input) {
    const enrolled = countFor(id)
    if (input.maxParticipants < enrolled) {
      throw new AppError(`Ya hay ${enrolled} inscritos. Elimina participantes antes de reducir el cupo.`)
    }
    const db = demoDb()
    db.events = db.events.map((e) => (e.id === id ? { id, participantCount: enrolled, ...input } : e))
    saveDemo()
  },
  async remove(id) {
    const db = demoDb()
    db.events = db.events.filter((e) => e.id !== id)
    db.participants = db.participants.filter((p) => p.eventId !== id)
    db.media = db.media.filter((m) => m.eventId !== id)
    db.links = db.links.filter((l) => l.eventId !== id)
    saveDemo()
  },
}
