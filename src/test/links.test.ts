import { describe, expect, it } from 'vitest'
import { detectProvider } from '@/features/media/schemas/link.schema'

describe('detectProvider', () => {
  it.each([
    ['https://drive.google.com/drive/folders/abc?usp=sharing', 'drive'],
    ['https://mega.nz/folder/AbC#key', 'mega'],
    ['https://mega.io/folder/x', 'mega'],
  ])('acepta %s', (url, provider) => expect(detectProvider(url)).toBe(provider))
  it.each(['http://drive.google.com/x', 'https://mega.nz.malo.com/x', 'https://evil.com/drive.google.com', 'javascript:alert(1)', 'https://user:pw@mega.nz/x'])('rechaza %s', (url) =>
    expect(detectProvider(url)).toBeNull())
})
