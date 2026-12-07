import { Plus } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { EventBoard } from '@/features/events/components/EventBoard'
import { useEventSelection } from '@/features/events/hooks/useEventSelection'

export default function DashboardPage() {
  const { create } = useEventSelection()
  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-3xl font-extrabold">Organiza los planes</h1>
        <Button variant="accent" onClick={() => create()}><Plus aria-hidden />Crear plan</Button>
      </div>
      <EventBoard canManage />
    </>
  )
}
