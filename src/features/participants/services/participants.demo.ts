import { hasStarted } from '@/features/events/types/status'
import { demoDb, saveDemo, snapshot } from '@/lib/demo/db'
import { AppError } from '@/lib/utils/errors'
import { normalizeName } from '@/lib/utils/format'
import type { ParticipantsService } from './participants.service'

export const demoParticipants: ParticipantsService = {
  async list(eventId) {
    return snapshot(demoDb().participants.filter((p) => p.eventId === eventId))
  },
  async register(eventId, fullName) {
    // Sin "await" entre validar e insertar: en la demo la operación es indivisible.
    const db = demoDb()
    const name = fullName.trim().replace(/\s+/g, ' ')
    const event = db.events.find((e) => e.id === eventId)
    if (!event) throw new AppError('Este plan ya no existe.')
    if (!name) throw new AppError('Escribe un nombre válido.')
    if (hasStarted(event)) throw new AppError('Las inscripciones de este plan ya cerraron.')
    const enrolled = db.participants.filter((p) => p.eventId === eventId)
    if (enrolled.some((p) => normalizeName(p.fullName) === normalizeName(name))) {
      throw new AppError('Ese nombre ya está inscrito en este plan.')
    }
    if (enrolled.length >= event.maxParticipants) throw new AppError('Ya no quedan cupos para este plan.')
    db.participants.push({ id: crypto.randomUUID(), eventId, fullName: name, createdAt: new Date().toISOString() })
    saveDemo()
  },
  async remove(id) {
    const db = demoDb()
    db.participants = db.participants.filter((p) => p.id !== id)
    saveDemo()
  },
}
