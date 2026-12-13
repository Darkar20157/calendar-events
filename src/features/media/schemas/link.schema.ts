import { z } from 'zod'
import type { LinkProvider } from '../types'

/** Dominios aceptados. Se compara el host completo para rechazar trucos como "mega.nz.malo.com". */
const HOSTS: Record<string, LinkProvider> = {
  'drive.google.com': 'drive',
  'mega.nz': 'mega',
  'www.mega.nz': 'mega',
  'mega.io': 'mega',
  'www.mega.io': 'mega',
}

export const PROVIDER_LABELS: Record<LinkProvider, string> = { drive: 'Google Drive', mega: 'MEGA' }

export function detectProvider(value: string): LinkProvider | null {
  try {
    const url = new URL(value)
    return url.protocol === 'https:' && !url.username && !url.password ? (HOSTS[url.hostname] ?? null) : null
  } catch {
    return null
  }
}

export const linkSchema = z.object({
  title: z.string().trim().min(2, 'Escribe un nombre para el enlace.').max(60, 'Máximo 60 caracteres.'),
  url: z.string().trim().max(500, 'El enlace es demasiado largo.').refine((v) => detectProvider(v) !== null, 'Usa un enlace https de Google Drive o MEGA.'),
})

export type LinkValues = z.infer<typeof linkSchema>
