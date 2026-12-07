import { describe, expect, it } from 'vitest'
import { externalMapsUrl, parseLocation } from '@/lib/maps'

describe('parseLocation', () => {
  it('lee coordenadas escritas a mano', () => {
    expect(parseLocation('4.4389, -75.2322')).toEqual({ latitude: 4.4389, longitude: -75.2322, mapsUrl: null })
  })
  it('extrae coordenadas de un enlace de Google Maps', () => {
    expect(parseLocation('https://www.google.com/maps/place/X/@4.44,-75.24,17z')).toMatchObject({ latitude: 4.44, longitude: -75.24 })
  })
  it('conserva los enlaces cortos sin coordenadas', () => {
    expect(parseLocation('https://maps.app.goo.gl/abc123')).toMatchObject({ latitude: null, mapsUrl: 'https://maps.app.goo.gl/abc123' })
  })
  it.each(['javascript:alert(1)', 'https://google.com.evil.co/maps', '120, 500', 'el parque'])('rechaza %s', (value) => {
    expect(parseLocation(value)).toBeNull()
  })
  it('no enlaza URL no confiables que vengan de la base de datos', () => {
    expect(externalMapsUrl({ latitude: null, longitude: null, mapsUrl: 'javascript:alert(1)' })).toBeNull()
  })
})
