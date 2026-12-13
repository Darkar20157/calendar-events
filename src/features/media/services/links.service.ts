import { env } from '@/app/config/env'
import type { MediaLink } from '../types'
import { demoLinks } from './links.demo'
import { supabaseLinks } from './links.supabase'
import type { LinkValues } from '../schemas/link.schema'

export interface LinksService {
  list(eventId: string): Promise<MediaLink[]>
  add(eventId: string, values: LinkValues): Promise<void>
  remove(id: string): Promise<void>
}

export const linksService: LinksService = env.isDemo ? demoLinks : supabaseLinks
