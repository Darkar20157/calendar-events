import { APP_CONFIG } from '@/app/config/app.config'
import { env } from '@/app/config/env'
import { getSupabase } from '@/lib/supabase/client'
import { toAppError } from '@/lib/supabase/errors'
import { AppError } from '@/lib/utils/errors'

export interface AuthService {
  isAdmin(): Promise<boolean>
  signIn(email: string, password: string): Promise<void>
  signOut(): Promise<void>
}

const DEMO_KEY = 'pid-demo-admin'

/** Solo para probar la interfaz. No es seguridad: no hay servidor detrás. */
const demoAuth: AuthService = {
  async isAdmin() {
    return sessionStorage.getItem(DEMO_KEY) === '1'
  },
  async signIn(email, password) {
    if (email !== APP_CONFIG.demoAdmin.email || password !== APP_CONFIG.demoAdmin.password) {
      throw new AppError('Correo o contraseña incorrectos.')
    }
    sessionStorage.setItem(DEMO_KEY, '1')
  },
  async signOut() {
    sessionStorage.removeItem(DEMO_KEY)
  },
}

const supabaseAuth: AuthService = {
  async isAdmin() {
    const client = getSupabase()
    const { data } = await client.auth.getSession()
    if (!data.session) return false
    const admin = await client.from('admin_users').select('user_id').eq('user_id', data.session.user.id).maybeSingle()
    if (admin.error) throw toAppError(admin.error)
    return admin.data !== null
  },
  async signIn(email, password) {
    const { error } = await getSupabase().auth.signInWithPassword({ email, password })
    if (error) throw new AppError('Correo o contraseña incorrectos.')
    if (!(await this.isAdmin())) {
      await this.signOut()
      throw new AppError('Esta cuenta no tiene acceso de administrador.')
    }
  },
  async signOut() {
    const { error } = await getSupabase().auth.signOut()
    if (error) throw toAppError(error)
  },
}

export const authService: AuthService = env.isDemo ? demoAuth : supabaseAuth
