const MB = 1024 * 1024

/**
 * Límites de carga. Cambia los valores aquí; los componentes los leen de este objeto.
 * El backend (bucket de Storage) debe tener los mismos límites: ver docs/SUPABASE.md.
 */
export const MEDIA_CONFIG = {
  MAX_IMAGE_SIZE: 8 * MB,
  MAX_VIDEO_SIZE: 50 * MB,
  ALLOWED_IMAGE_TYPES: ['image/jpeg', 'image/png', 'image/webp'] as readonly string[],
  ALLOWED_VIDEO_TYPES: ['video/mp4', 'video/webm'] as readonly string[],
  MAX_FILES_PER_UPLOAD: 10,
  BUCKET: 'event-media',
}
