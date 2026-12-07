import { LogOut } from 'lucide-react'
import { NavLink, Outlet } from 'react-router'
import { toast } from 'sonner'
import { AppShell } from '@/components/layout/AppShell'
import { Button } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/skeleton'
import { LoginForm } from '@/features/auth/components/LoginForm'
import { useAdminSession } from '@/features/auth/hooks/useAdminSession'
import { cn } from '@/lib/utils/cn'
import { errorMessage } from '@/lib/utils/errors'

const link = ({ isActive }: { isActive: boolean }) => cn('rounded-full px-4 py-2 text-sm font-semibold', isActive ? 'bg-surface-2' : 'text-muted')

/** La protección real son las políticas RLS; esta guarda solo decide qué pantalla mostrar. */
export default function AdminLayout() {
  const { isAdmin, isLoading, signOut } = useAdminSession()

  if (isLoading) return <AppShell home="/admin"><Skeleton className="h-96" /></AppShell>
  if (!isAdmin) return <AppShell home="/admin"><LoginForm /></AppShell>

  return (
    <AppShell home="/admin" actions={
      <>
        <NavLink to="/admin" end className={link}>Planes</NavLink>
        <NavLink to="/admin/tipos" className={link}>Tipos de evento</NavLink>
        <NavLink to="/" className={link}>Ver sitio público</NavLink>
        <Button variant="outline" size="sm" onClick={() => signOut().catch((e: unknown) => toast.error(errorMessage(e)))}><LogOut aria-hidden />Salir</Button>
      </>
    }>
      <Outlet />
    </AppShell>
  )
}
