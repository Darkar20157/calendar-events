export type MediaKind = 'image' | 'video'

export interface MediaItem {
  id: string
  eventId: string
  kind: MediaKind
  url: string
  downloadUrl: string
  storagePath: string
  fileName: string
  mimeType: string
  sizeBytes: number
  createdAt: string
}
