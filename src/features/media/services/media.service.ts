import { env } from '@/app/config/env'
import type { MediaItem } from '../types'
import { demoMedia } from './media.demo'
import { supabaseMedia } from './media.supabase'

export interface MediaService {
  list(eventId: string): Promise<MediaItem[]>
  upload(eventId: string, files: File[]): Promise<void>
  remove(item: MediaItem): Promise<void>
}

export const mediaService: MediaService = env.isDemo ? demoMedia : supabaseMedia
