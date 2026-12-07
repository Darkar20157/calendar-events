import { describe, expect, it } from 'vitest'
import { MEDIA_CONFIG } from '@/app/config/media.config'
import { validateFile, validateFiles } from '@/features/media/schemas/media.validation'

/** jsdom no implementa Blob.arrayBuffer, así que se usa el File de Node. */
async function file(bytes: number[], name: string, type: string) {
  const { File: NodeFile } = await import('node:buffer')
  return new NodeFile([new Uint8Array(bytes)], name, { type }) as unknown as File
}

describe('validación de archivos', () => {
  it('acepta un PNG real', async () => {
    expect(await validateFile(await file([0x89, 0x50, 0x4e, 0x47, 1, 2], 'a.png', 'image/png'))).toBeNull()
  })
  it('rechaza un archivo renombrado', async () => {
    expect(await validateFile(await file([1, 2, 3, 4], 'a.png', 'image/png'))).toContain('no corresponde')
  })
  it('rechaza formatos no permitidos', async () => {
    expect(await validateFile(await file([1], 'a.svg', 'image/svg+xml'))).toContain('no permitido')
  })
  it('limita la cantidad por carga', async () => {
    const one = await file([1], 'a.png', 'image/png')
    const result = await validateFiles(Array.from({ length: MEDIA_CONFIG.MAX_FILES_PER_UPLOAD + 1 }, () => one))
    expect(result.valid).toHaveLength(0)
  })
})
