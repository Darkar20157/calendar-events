const url = import.meta.env.VITE_SUPABASE_URL?.trim() ?? ''
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY?.trim() ?? ''

if (Boolean(url) !== Boolean(anonKey)) {
  throw new Error('Configura VITE_SUPABASE_URL y VITE_SUPABASE_PUBLISHABLE_KEY juntas, o deja ambas vacías.')
}

export const env = {
  supabaseUrl: url,
  supabaseAnonKey: anonKey,
  contactEmail: import.meta.env.VITE_CONTACT_EMAIL?.trim() ?? '',
  /** Sin credenciales, la app funciona con datos locales del navegador. */
  isDemo: !url,
} as const
