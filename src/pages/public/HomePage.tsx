import { AppShell } from '@/components/layout/AppShell'
import { EventBoard } from '@/features/events/components/EventBoard'

export default function HomePage() {
  return (
    <AppShell>
      <div className="space-y-1">
        <h1 className="text-3xl font-extrabold sm:text-5xl">¿Qué plan hay en Ibagué?</h1>
        <p className="text-muted sm:text-lg">Elige un día, mira quién va y aparta tu cupo. No necesitas crear una cuenta.</p>
      </div>
      <EventBoard />
    </AppShell>
  )
}
