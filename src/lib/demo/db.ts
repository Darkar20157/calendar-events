import { createSeed, type DemoData } from './seed'

/**
 * "Base de datos" del modo demo. Persiste en localStorage, excepto los archivos subidos,
 * que viven en memoria y se pierden al recargar.
 */
const KEY = 'pid-demo-v1'
let data: DemoData | null = null

function load(): DemoData {
  const seed = createSeed()
  try {
    const raw = localStorage.getItem(KEY)
    if (raw) {
      const saved = JSON.parse(raw) as Omit<DemoData, 'media' | 'links'> & { links?: DemoData['links'] }
      return { ...saved, links: saved.links ?? [], media: seed.media }
    }
  } catch {
    /* almacenamiento bloqueado o dañado: se usa la semilla */
  }
  return seed
}

export function demoDb(): DemoData {
  data ??= load()
  return data
}

export function saveDemo(): void {
  if (!data) return
  const { categories, events, participants, links } = data
  try {
    localStorage.setItem(KEY, JSON.stringify({ categories, events, participants, links: links }))
  } catch {
    /* sin persistencia */
  }
}

export function resetDemo(): void {
  data = null
  try {
    localStorage.removeItem(KEY)
  } catch {
    /* nada que borrar */
  }
}

/** Devuelve copias para que la caché de consultas detecte los cambios. */
export const snapshot = <T>(value: T): T => structuredClone(value)
