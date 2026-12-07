import { beforeEach, describe, expect, it } from 'vitest'
import { eventsService } from '@/features/events/services/events.service'
import { participantsService } from '@/features/participants/services/participants.service'
import { resetDemo } from '@/lib/demo/db'

const find = async (id: string) => (await eventsService.list()).find((e) => e.id === id)

describe('inscripciones (modo demo)', () => {
  beforeEach(resetDemo)

  it('inscribe y actualiza el contador', async () => {
    await participantsService.register('e1', '  Ana   Torres ')
    expect((await find('e1'))?.participantCount).toBe(9)
  })
  it('rechaza duplicados sin importar tildes o mayúsculas', async () => {
    await expect(participantsService.register('e1', 'laura gomez')).rejects.toThrow('ya está inscrito')
  })
  it('no supera el cupo con solicitudes simultáneas', async () => {
    const results = await Promise.allSettled(['Ana Uno', 'Ana Dos', 'Ana Tres'].map((n) => participantsService.register('e1', n)))
    expect(results.filter((r) => r.status === 'fulfilled')).toHaveLength(2)
    expect((await find('e1'))?.participantCount).toBe(10)
  })
  it('cierra las inscripciones de planes pasados', async () => {
    await expect(participantsService.register('e7', 'Persona Nueva')).rejects.toThrow('cerraron')
  })
  it('no permite bajar el cupo por debajo de los inscritos', async () => {
    const event = await find('e1')
    if (!event) throw new Error('falta la semilla')
    const { id, participantCount: _count, ...input } = event
    await expect(eventsService.update(id, { ...input, maxParticipants: 2 })).rejects.toThrow('inscritos')
  })
})
