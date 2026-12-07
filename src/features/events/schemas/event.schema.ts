import { z } from 'zod'
import { parseLocation } from '@/lib/maps'
import type { EventInput, SportEvent } from '../types'

const required = (label: string, max: number) =>
  z.string().trim().min(1, `Escribe ${label}.`).max(max, `Máximo ${max} caracteres.`)

export const eventFormSchema = z.object({
  name: required('el nombre del evento', 80),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Elige la fecha.'),
  time: z.string().regex(/^\d{2}:\d{2}$/, 'Elige la hora.'),
  venueName: required('el nombre del lugar', 100),
  location: z.string().trim().refine((v) => parseLocation(v) !== null, 'Usa "latitud, longitud" o un enlace https de Google Maps.'),
  participation: z.enum(['women', 'men', 'mixed']),
  maxParticipants: z
    .number({ error: 'Indica cuántas personas caben.' })
    .int('Debe ser un número entero.')
    .min(1, 'Mínimo 1 persona.')
    .max(500, 'Máximo 500 personas.'),
  level: z.enum(['low', 'intermediate', 'advanced', 'betting']),
  categoryId: z.string().min(1, 'Elige el tipo de evento.'),
})

export type EventFormValues = z.infer<typeof eventFormSchema>

export function toEventInput({ location, ...values }: EventFormValues): EventInput {
  const parsed = parseLocation(location)
  return { ...values, latitude: parsed?.latitude ?? null, longitude: parsed?.longitude ?? null, mapsUrl: parsed?.mapsUrl ?? null }
}

export function toFormValues(event: SportEvent | undefined, date = ''): EventFormValues {
  if (!event) {
    return { name: '', date, time: '', venueName: '', location: '', participation: 'mixed', maxParticipants: 10, level: 'low', categoryId: '' }
  }
  const coords = event.latitude !== null && event.longitude !== null ? `${event.latitude}, ${event.longitude}` : ''
  const { name, time, venueName, participation, maxParticipants, level, categoryId } = event
  return { name, date: event.date, time, venueName, location: event.mapsUrl ?? coords, participation, maxParticipants, level, categoryId }
}
