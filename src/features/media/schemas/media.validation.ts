import { MEDIA_CONFIG } from '@/app/config/media.config'
import { formatBytes } from '@/lib/utils/format'

const SIGNATURES: Record<string, (b: Uint8Array) => boolean> = {
  'image/jpeg': (b) => b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff,
  'image/png': (b) => b[0] === 0x89 && ascii(b, 1, 4) === 'PNG',
  'image/webp': (b) => ascii(b, 0, 4) === 'RIFF' && ascii(b, 8, 12) === 'WEBP',
  'video/mp4': (b) => ascii(b, 4, 8) === 'ftyp',
  'video/webm': (b) => b[0] === 0x1a && b[1] === 0x45 && b[2] === 0xdf && b[3] === 0xa3,
}
const ascii = (b: Uint8Array, from: number, to: number) => String.fromCharCode(...b.slice(from, to))

/** Devuelve el motivo del rechazo, o null si el archivo es válido. */
export async function validateFile(file: File): Promise<string | null> {
  const isImage = MEDIA_CONFIG.ALLOWED_IMAGE_TYPES.includes(file.type)
  const isVideo = MEDIA_CONFIG.ALLOWED_VIDEO_TYPES.includes(file.type)
  if (!isImage && !isVideo) return `${file.name}: formato no permitido.`
  const max = isImage ? MEDIA_CONFIG.MAX_IMAGE_SIZE : MEDIA_CONFIG.MAX_VIDEO_SIZE
  if (file.size === 0) return `${file.name}: el archivo está vacío.`
  if (file.size > max) return `${file.name}: pesa más de ${formatBytes(max)}.`
  // Se revisan los primeros bytes para detectar archivos renombrados.
  const header = new Uint8Array(await file.slice(0, 12).arrayBuffer())
  const matches = SIGNATURES[file.type]
  return matches && !matches(header) ? `${file.name}: el contenido no corresponde al formato.` : null
}

export async function validateFiles(files: File[]): Promise<{ valid: File[]; errors: string[] }> {
  if (files.length > MEDIA_CONFIG.MAX_FILES_PER_UPLOAD) {
    return { valid: [], errors: [`Sube máximo ${MEDIA_CONFIG.MAX_FILES_PER_UPLOAD} archivos a la vez.`] }
  }
  const results = await Promise.all(files.map(async (file) => ({ file, error: await validateFile(file) })))
  return {
    valid: results.filter((r) => !r.error).map((r) => r.file),
    errors: results.flatMap((r) => (r.error ? [r.error] : [])),
  }
}
