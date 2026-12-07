import { format, parseISO } from 'date-fns'
import { es } from 'date-fns/locale'

/** Las fechas se manejan como hora local de Colombia: "yyyy-MM-dd" y "HH:mm", sin conversión de zona. */
export const toDate = (date: string, time = '00:00') => parseISO(`${date}T${time}`)
export const toDateKey = (date: Date) => format(date, 'yyyy-MM-dd')

export const formatDate = (date: string, pattern = "EEEE d 'de' MMMM") => format(toDate(date), pattern, { locale: es })
export const formatTime = (time: string) => format(toDate('2000-01-01', time), 'h:mm a')
export const capitalize = (text: string) => text.charAt(0).toUpperCase() + text.slice(1)

export function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`
  return `${(bytes / 1024 / 1024).toFixed(1)} MB`
}

/** Clave para detectar nombres repetidos: ignora mayúsculas, tildes y espacios extra. */
export const normalizeName = (name: string) =>
  name.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase().trim().replace(/\s+/g, ' ')
