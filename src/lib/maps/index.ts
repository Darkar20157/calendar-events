export interface Location {
  latitude: number | null
  longitude: number | null
  mapsUrl: string | null
}

const NUM = String.raw`(-?\d{1,3}(?:\.\d+)?)`
const PLAIN = new RegExp(String.raw`^\s*${NUM}\s*,\s*${NUM}\s*$`)
const IN_URL = [
  new RegExp(`!3d${NUM}!4d${NUM}`), // marcador exacto
  new RegExp(`[?&](?:q|query|ll|destination)=${NUM}(?:,|%2C)${NUM}`, 'i'),
  new RegExp(`@${NUM},${NUM}`), // centro del mapa
]

export const isValidCoordinate = (lat: number, lng: number) => Math.abs(lat) <= 90 && Math.abs(lng) <= 180

/** Solo https de dominios de Google Maps: evita enlaces peligrosos como "javascript:". */
export function isGoogleMapsUrl(value: string): boolean {
  try {
    const { protocol, hostname, pathname } = new URL(value)
    if (protocol !== 'https:') return false
    if (hostname === 'maps.app.goo.gl') return true
    if (hostname === 'goo.gl') return pathname.startsWith('/maps')
    if (/^maps\.google\.(com|com\.co)$/.test(hostname)) return true
    return /^(www\.)?google\.(com|com\.co)$/.test(hostname) && pathname.startsWith('/maps')
  } catch {
    return false
  }
}

/** Interpreta "4.43, -75.23" o un enlace de Google Maps. Devuelve null si no reconoce el texto. */
export function parseLocation(input: string): Location | null {
  const text = input.trim()
  if (!text) return { latitude: null, longitude: null, mapsUrl: null }

  const plain = PLAIN.exec(text)
  if (plain) {
    const latitude = Number(plain[1])
    const longitude = Number(plain[2])
    return isValidCoordinate(latitude, longitude) ? { latitude, longitude, mapsUrl: null } : null
  }

  if (!isGoogleMapsUrl(text)) return null
  for (const pattern of IN_URL) {
    const match = pattern.exec(text)
    if (!match) continue
    const latitude = Number(match[1])
    const longitude = Number(match[2])
    if (isValidCoordinate(latitude, longitude)) return { latitude, longitude, mapsUrl: text }
  }
  // Los enlaces cortos no traen coordenadas: se guarda solo el enlace.
  return { latitude: null, longitude: null, mapsUrl: text }
}

export const embedUrl = (lat: number, lng: number) => `https://maps.google.com/maps?q=${lat},${lng}&z=16&output=embed`

export function externalMapsUrl({ latitude, longitude, mapsUrl }: Location): string | null {
  if (mapsUrl && isGoogleMapsUrl(mapsUrl)) return mapsUrl
  if (latitude !== null && longitude !== null) return `https://www.google.com/maps/search/?api=1&query=${latitude},${longitude}`
  return null
}
