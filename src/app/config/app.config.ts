export const APP_CONFIG = {
  name: 'Planes en Ibagué Deportes',
  shortName: 'Planes en Ibagué',
  /** Pon el logo oficial en /public (p. ej. "/logo.png") y escribe aquí su ruta. */
  logoSrc: null as string | null,
  locale: 'es-CO',
  demoAdmin: { email: 'admin@demo.co', password: 'demo1234' },
} as const

/** Colores disponibles para los tipos de evento. */
export const CATEGORY_COLORS = ['#1f9d6b', '#c42d6c', '#e0821a', '#2f74c0', '#7b55c7', '#c9453a', '#0e8f9c', '#8a7a10'] as const
