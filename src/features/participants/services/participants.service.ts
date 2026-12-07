import { env } from '@/app/config/env'
import type { Participant } from '../types'
import { demoParticipants } from './participants.demo'
import { supabaseParticipants } from './participants.supabase'

export interface ParticipantsService {
  list(eventId: string): Promise<Participant[]>
  register(eventId: string, fullName: string): Promise<void>
  remove(id: string): Promise<void>
}

export const participantsService: ParticipantsService = env.isDemo ? demoParticipants : supabaseParticipants
