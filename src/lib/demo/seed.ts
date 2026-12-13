import { addDays } from 'date-fns'
import type { EventCategory, MediaItem, Participant, SportEvent, MediaLink } from '@/types'
import { toDateKey } from '@/lib/utils/format'

const now = new Date().toISOString()
const day = (offset: number) => toDateKey(addDays(new Date(), offset))

const categories: EventCategory[] = [
  { id: 'c-futbol', name: 'Fútbol', color: '#1f9d6b' },
  { id: 'c-voley', name: 'Voleibol', color: '#c42d6c' },
  { id: 'c-ciclismo', name: 'Ciclismo', color: '#2f74c0' },
  { id: 'c-senderismo', name: 'Senderismo', color: '#e0821a' },
  { id: 'c-social', name: 'Plan social', color: '#7b55c7' },
]

type Seed = [string, string, number, string, string, number | null, number | null, SportEvent['participation'], number, SportEvent['level'], string, number]

// Lugares y coordenadas aproximadas, solo para la demostración.
const seeds: Seed[] = [
  ['e1', 'Fútbol 5 nocturno', 1, '20:00', 'Cancha sintética La 60', 4.4372, -75.2007, 'mixed', 10, 'intermediate', 'c-futbol', 8],
  ['e2', 'Voley bajo los ocobos', 3, '17:30', 'Parque Deportivo', 4.4398, -75.2108, 'women', 12, 'low', 'c-voley', 5],
  ['e3', 'Rodada al Cañón del Combeima', 5, '06:00', 'Plaza de Bolívar', 4.4447, -75.2424, 'mixed', 25, 'advanced', 'c-ciclismo', 11],
  ['e4', 'Caminata ecológica', 8, '07:00', 'Jardín Botánico San Jorge', 4.4530, -75.2380, 'mixed', 20, 'low', 'c-senderismo', 20],
  ['e5', 'Reto de penales', 8, '19:00', 'Cancha del barrio Jordán', null, null, 'men', 14, 'betting', 'c-futbol', 6],
  ['e6', 'Café y juegos de mesa', 14, '16:00', 'Centro de Ibagué', null, null, 'mixed', 16, 'low', 'c-social', 3],
  ['e7', 'Torneo relámpago de voley', -6, '09:00', 'Coliseo Mayor', 4.4350, -75.2150, 'mixed', 18, 'intermediate', 'c-voley', 18],
]

const NAMES = ['Laura Gómez', 'Andrés Rojas', 'Camila Ortiz', 'Juan Pablo Díaz', 'Valentina Ruiz', 'Santiago Mora', 'Daniela Pérez', 'Felipe Lozano', 'Mariana Cruz', 'Sebastián Vera', 'Paula Herrera', 'Nicolás Guzmán', 'Sofía Barrios', 'Mateo Cárdenas', 'Isabella Reyes', 'David Quintero', 'Gabriela Nieto', 'Julián Parra', 'Sara Melo', 'Tomás Ibarra']

const placeholder = (label: string, color: string) =>
  `data:image/svg+xml;charset=utf-8,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600"><rect width="800" height="600" fill="${color}"/><path d="M0 600 300 250l130 160 80-100 290 290z" fill="#fff" opacity=".25"/><text x="400" y="130" font-family="sans-serif" font-size="40" fill="#fff" text-anchor="middle">${label}</text></svg>`)}`

export interface DemoData {
  categories: EventCategory[]
  events: SportEvent[]
  participants: Participant[]
  media: MediaItem[]
  links: MediaLink[]
}

export function createSeed(): DemoData {
  const events: SportEvent[] = seeds.map(([id, name, offset, time, venueName, latitude, longitude, participation, maxParticipants, level, categoryId]) => ({
    id, name, date: day(offset), time, venueName, latitude, longitude, mapsUrl: null, participation, maxParticipants, level, categoryId, participantCount: 0,
  }))
  const participants = seeds.flatMap(([eventId, , , , , , , , , , , count]) =>
    NAMES.slice(0, count).map((fullName, i) => ({ id: `${eventId}-p${i}`, eventId, fullName, createdAt: now })),
  )
  const media: MediaItem[] = ['#c42d6c', '#0f5c4a', '#2f74c0'].map((color, i) => {
    const url = placeholder(`Foto de ejemplo ${i + 1}`, color)
    return { id: `m${i}`, eventId: 'e7', kind: 'image', url, downloadUrl: url, storagePath: '', fileName: `ejemplo-${i + 1}.svg`, mimeType: 'image/svg+xml', sizeBytes: url.length, createdAt: now }
  })
  return { categories, events, participants, media, links: [] }
}
