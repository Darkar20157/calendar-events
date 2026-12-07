import { CalendarPlus, CircleAlert, Pencil, Trash2 } from 'lucide-react'
import { lazy, Suspense, useState } from 'react'
import { EventCard } from '@/components/events/EventCard'
import { Button } from '@/components/ui/button'
import { ConfirmDialog } from '@/components/ui/confirm-dialog'
import { Skeleton } from '@/components/ui/skeleton'
import { EmptyState } from '@/components/ui/state'
import { useCategories } from '@/features/event-categories/hooks/useCategories'
import { cn } from '@/lib/utils/cn'
import { useDeleteEvent, useEvents } from '../hooks/useEvents'
import { useEventSelection } from '../hooks/useEventSelection'
import { hasStarted } from '../types/status'
import { CategoryFilter } from './CategoryFilter'
import { EventSheet } from './EventSheet'
import { NextPlan } from './NextPlan'

const EventCalendar = lazy(() => import('@/components/calendar/EventCalendar'))

/** Vista principal compartida por la página pública y el panel administrativo. */
export function EventBoard({ canManage = false }: { canManage?: boolean }) {
  const eventsQuery = useEvents()
  const categories = useCategories().data ?? []
  const selection = useEventSelection()
  const remove = useDeleteEvent()
  const [categoryId, setCategoryId] = useState<string | null>(null)
  const [past, setPast] = useState(false)

  const all = eventsQuery.data ?? []
  const filtered = categoryId ? all.filter((e) => e.categoryId === categoryId) : all
  const upcoming = filtered.filter((e) => !hasStarted(e))
  const cards = past ? filtered.filter((e) => hasStarted(e)).reverse() : upcoming
  const categoryOf = (id: string) => categories.find((c) => c.id === id)

  if (eventsQuery.isError) {
    return (
      <EmptyState icon={CircleAlert} title="No pudimos cargar los planes" description="Revisa tu conexión e inténtalo de nuevo."
        action={<Button onClick={() => void eventsQuery.refetch()}>Reintentar</Button>} />
    )
  }

  return (
    <>
      <div className="grid gap-6 lg:grid-cols-[minmax(0,2.1fr)_minmax(0,1fr)] lg:items-start">
        <div className="min-w-0 space-y-3">
        <CategoryFilter categories={categories} value={categoryId} onChange={setCategoryId} />
        {eventsQuery.isPending ? (
          <Skeleton className="h-[34rem]" />
        ) : (
          <Suspense fallback={<Skeleton className="h-[34rem]" />}>
            <EventCalendar events={filtered} categories={categories} onSelectEvent={selection.open} onCreateOnDate={canManage ? selection.create : undefined} />
          </Suspense>
        )}
        </div>
        <aside>
          {eventsQuery.isPending ? <Skeleton className="h-64" /> : (
            <NextPlan event={upcoming[0]} category={upcoming[0] && categoryOf(upcoming[0].categoryId)} onOpen={selection.open} />
          )}
        </aside>
      </div>

      <section aria-labelledby="cards-title" className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 id="cards-title" className="text-2xl font-extrabold">{past ? 'Planes anteriores' : 'Próximos planes'}</h2>
          <div className="flex rounded-full bg-surface-2 p-1" role="group" aria-label="Filtrar por fecha">
            {[false, true].map((value) => (
              <button key={String(value)} type="button" aria-pressed={past === value} onClick={() => setPast(value)}
                className={cn('rounded-full px-4 py-1.5 text-sm font-semibold', past === value && 'bg-surface shadow')}>
                {value ? 'Anteriores' : 'Próximos'}
              </button>
            ))}
          </div>
        </div>

        {eventsQuery.isPending ? (
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">{[1, 2, 3].map((i) => <Skeleton key={i} className="h-56" />)}</div>
        ) : cards.length === 0 ? (
          <EmptyState icon={CalendarPlus} title={past ? 'No hay planes anteriores' : 'No hay planes programados'}
            description={categoryId ? 'Prueba con otro tipo de evento.' : undefined}
            action={canManage ? <Button onClick={() => selection.create()}>Crear plan</Button> : undefined} />
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {cards.map((event) => (
              <EventCard key={event.id} event={event} category={categoryOf(event.categoryId)} onOpen={() => selection.open(event.id)}
                actions={canManage ? (
                  <>
                    <Button variant="outline" size="sm" onClick={() => selection.edit(event.id)}><Pencil aria-hidden />Editar</Button>
                    <ConfirmDialog title="Eliminar plan" confirmLabel="Eliminar plan"
                      description={`Se borrará "${event.name}" con sus inscritos, fotos y videos. No se puede deshacer.`}
                      onConfirm={() => remove.mutate(event.id)}
                      trigger={<Button variant="ghost" size="sm" className="text-danger"><Trash2 aria-hidden />Eliminar</Button>} />
                  </>
                ) : undefined}
              />
            ))}
          </div>
        )}
      </section>

      <EventSheet events={all} categories={categories} isLoading={eventsQuery.isPending} canManage={canManage} />
    </>
  )
}
