import { MapPinOff } from 'lucide-react'
import { Link } from 'react-router'
import { AppShell } from '@/components/layout/AppShell'
import { Button } from '@/components/ui/button'
import { EmptyState } from '@/components/ui/state'

export default function NotFoundPage() {
  return (
    <AppShell>
      <EmptyState icon={MapPinOff} title="Esta página no existe" action={<Button asChild><Link to="/">Ver los planes</Link></Button>} />
    </AppShell>
  )
}
