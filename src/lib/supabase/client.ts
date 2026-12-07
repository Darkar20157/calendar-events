import { createClient, type SupabaseClient } from '@supabase/supabase-js'
import { env } from '@/app/config/env'
import type { Database } from '@/types/database'

let client: SupabaseClient<Database> | null = null

export function getSupabase(): SupabaseClient<Database> {
  if (env.isDemo) throw new Error('Supabase no está configurado.')
  client ??= createClient<Database>(env.supabaseUrl, env.supabaseAnonKey)
  return client
}
