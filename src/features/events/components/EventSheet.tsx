import { Pencil, SearchX } from 'lucide-react'
import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { ResponsiveSheet } from '@/components/ui/responsive-sheet'
import { EmptyState } from '@/components/ui/state'
import type { EventCategory } from '@/types'
import { useEventSelection } from '../hooks/useEventSelection'
import type { SportEvent } from '../types'
import { EventDetails } from './EventDetails'
import { EventForm } from './EventForm'

interface Props {
  events: SportEvent[]
  categories: EventCategory[]
  isLoading: boolean
  canManage: boolean
}

/** Decide qué mostrar (detalle, crear o editar); la presentación la resuelve ResponsiveSheet. */
export function EventSheet({ events, categories, isLoading, canManage }: Props) {
  const selection = useEventSelection()
  const creating = canManage && selection.isCreating
  const open = creating || Boolean(selection.eventId && !isLoading)
  const event = events.find((e) => e.id === selection.eventId)
  const editing = canManage && selection.isEditing && Boolean(event)

  const current = {
    title: creating ? 'Nuevo plan' : editing ? 'Editar plan' : (event?.name ?? 'Plan no encontrado'),
    body: creating ? (
      <EventForm key="new" defaultDate={selection.newDate} onDone={selection.close} />
    ) : editing && event ? (
      <EventForm key={event.id} event={event} onDone={() => selection.open(event.id)} />
    ) : event ? (
      <div className="space-y-4">
        {canManage && <Button variant="outline" size="sm" onClick={() => selection.edit(event.id)}><Pencil aria-hidden />Editar plan</Button>}
        <EventDetails key={event.id} event={event} category={categories.find((c) => c.id === event.categoryId)} canManage={canManage} />
      </div>
    ) : (
      <EmptyState icon={SearchX} title="Este plan ya no está disponible" />
    ),
  }

  // Conserva el último contenido mientras el panel se cierra con animación.
  const [shown, setShown] = useState(current)
  if (open && (shown.title !== current.title)) setShown(current)
  const view = open ? current : shown

  return (
    <ResponsiveSheet open={open} onClose={selection.close} title={view.title}>
      {view.body}
    </ResponsiveSheet>
  )
}
