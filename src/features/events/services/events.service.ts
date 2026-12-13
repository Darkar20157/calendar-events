import { env } from '@/app/config/env'
import type { EventInput, SportEvent } from '../types'
import { demoEvents } from './events.demo'
import { supabaseEvents } from './events.supabase'

export interface EventsService {
  list(): Promise<SportEvent[]>
  create(input: EventInput): Promise<void>
  update(id: string, input: EventInput): Promise<void>
  remove(id: string): Promise<void>

}

export const eventsService: EventsService = env.isDemo ? demoEvents : supabaseEvents
