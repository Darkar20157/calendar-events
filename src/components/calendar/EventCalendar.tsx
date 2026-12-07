import type { EventContentArg } from '@fullcalendar/core'
import esLocale from '@fullcalendar/core/locales/es'
import dayGridPlugin from '@fullcalendar/daygrid'
import interactionPlugin from '@fullcalendar/interaction'
import listPlugin from '@fullcalendar/list'
import FullCalendar from '@fullcalendar/react'
import timeGridPlugin from '@fullcalendar/timegrid'
import { CalendarX, ChevronLeft, ChevronRight } from 'lucide-react'
import { useEffect, useMemo, useRef, useState, type CSSProperties } from 'react'
import { Button } from '@/components/ui/button'
import { useMediaQuery } from '@/hooks/useMediaQuery'
import { cn } from '@/lib/utils/cn'
import { capitalize, formatDate, formatTime, toDateKey } from '@/lib/utils/format'
import type { EventCategory, SportEvent } from '@/types'

type View = 'month' | 'week' | 'day'
const VIEW_LABELS: Record<View, string> = { month: 'Mes', week: 'Semana', day: 'Día' }
/** En pantallas pequeñas, semana y día son listas: la rejilla por horas quedaría ilegible. */
const VIEWS: Record<View, { wide: string; compact: string }> = {
  month: { wide: 'dayGridMonth', compact: 'dayGridMonth' },
  week: { wide: 'timeGridWeek', compact: 'listWeek' },
  day: { wide: 'timeGridDay', compact: 'listDay' },
}

interface Props {
  events: SportEvent[]
  categories: EventCategory[]
  onSelectEvent: (id: string) => void
  /** Si se pasa, tocar un día libre en escritorio crea un plan en esa fecha. */
  onCreateOnDate?: (date: string) => void
}

export default function EventCalendar({ events, categories, onSelectEvent, onCreateOnDate }: Props) {
  const ref = useRef<FullCalendar>(null)
  const compact = useMediaQuery('(max-width: 767px)')
  const [view, setView] = useState<View>('month')
  const [title, setTitle] = useState('')
  const [selected, setSelected] = useState(() => toDateKey(new Date()))

  const colors = useMemo(() => new Map(categories.map((c) => [c.id, c])), [categories])
  const calendarEvents = useMemo(
    () => events.map((e) => ({ id: e.id, title: e.name, start: `${e.date}T${e.time}`, extendedProps: { event: e } })),
    [events],
  )
  const dayEvents = events.filter((e) => e.date === selected)
  // La rejilla empieza a las 5 a. m., o antes si algún plan madruga más.
  const firstHour = Math.min(5, ...events.map((e) => Number(e.time.slice(0, 2))))

  useEffect(() => {
    const target = VIEWS[view][compact ? 'compact' : 'wide']
    // Se difiere para que FullCalendar no actualice en medio de un render de React.
    queueMicrotask(() => ref.current?.getApi().changeView(target))
  }, [view, compact])

  const move = (action: 'prev' | 'next' | 'today') => {
    const api = ref.current?.getApi()
    api?.[action]()
    if (action === 'today') setSelected(toDateKey(new Date()))
  }

  const renderEvent = ({ event, view: current }: EventContentArg) => {
    const data = event.extendedProps.event as SportEvent
    const category = colors.get(data.categoryId)
    const style = { '--cat': category?.color ?? 'var(--primary)' } as CSSProperties
    const label = `${category?.name ?? 'Plan'}: ${data.name}, ${formatTime(data.time)}`

    if (current.type.startsWith('list')) {
      return (
        <button type="button" className="text-left" onClick={() => onSelectEvent(data.id)}>
          <span className="font-bold">{data.name}</span>
          <span className="block text-xs text-muted">{category?.name}, {data.venueName}</span>
        </button>
      )
    }
    if (compact) return <span className="cal-dot" style={style} title={label} />
    return (
      <div className="cal-chip" style={style} title={label}>
        <p className="truncate text-[0.7rem] font-bold text-muted">{category?.name}</p>
        <p className="truncate text-xs font-bold">{data.name}</p>
        <p className="truncate text-[0.7rem]">{formatTime(data.time)}</p>
      </div>
    )
  }

  return (
    <section aria-label="Calendario de planes" className="rounded-3xl border bg-surface p-3 sm:p-4">
      <div className="mb-3 flex flex-wrap items-center gap-2">
        <h2 className="mr-auto text-xl font-extrabold sm:text-2xl" aria-live="polite">{capitalize(title)}</h2>
        <div className="flex items-center gap-1">
        <Button variant="outline" size="sm" onClick={() => move('today')}>Hoy</Button>
        <Button variant="ghost" size="icon" onClick={() => move('prev')} aria-label="Anterior"><ChevronLeft aria-hidden /></Button>
        <Button variant="ghost" size="icon" onClick={() => move('next')} aria-label="Siguiente"><ChevronRight aria-hidden /></Button>
        </div>
        <div className="flex w-full rounded-full bg-surface-2 p-1 sm:w-auto" role="group" aria-label="Vista del calendario">
          {(Object.keys(VIEW_LABELS) as View[]).map((key) => (
            <button
              key={key}
              type="button"
              aria-pressed={view === key}
              onClick={() => setView(key)}
              className={cn('flex-1 rounded-full px-4 py-1.5 text-sm font-semibold', view === key && 'bg-surface shadow')}
            >
              {VIEW_LABELS[key]}
            </button>
          ))}
        </div>
      </div>

      <div className={cn('agenda', compact && 'is-compact', onCreateOnDate && !compact && 'is-editable')}>
        <FullCalendar
          ref={ref}
          plugins={[dayGridPlugin, timeGridPlugin, listPlugin, interactionPlugin]}
          locale={esLocale}
          initialView="dayGridMonth"
          headerToolbar={false}
          height="auto"
          fixedWeekCount={false}
          dayMaxEvents={compact ? false : 2}
          eventDisplay="block"
          defaultTimedEventDuration="01:30"
          allDaySlot={false}
          slotMinTime={`0${firstHour}:00:00`}
          slotMaxTime="24:00:00"
          nowIndicator
          noEventsContent="No hay planes en estas fechas."
          events={calendarEvents}
          eventContent={renderEvent}
          dayCellClassNames={({ date }) => (compact && toDateKey(date) === selected ? ['is-selected'] : [])}
          datesSet={(arg) => setTitle(arg.view.title)}
          eventClick={({ event, jsEvent }) => {
            jsEvent.preventDefault()
            if (compact && view === 'month') setSelected(toDateKey(event.start ?? new Date()))
            else onSelectEvent(event.id)
          }}
          eventInteractive={!compact}
          dateClick={({ date }) => {
            if (compact) setSelected(toDateKey(date))
            else onCreateOnDate?.(toDateKey(date))
          }}
        />
      </div>

      {compact && view === 'month' && (
        <div className="mt-4 space-y-2 border-t pt-4">
          <h3 className="font-bold">{capitalize(formatDate(selected))}</h3>
          {dayEvents.length === 0 && <p className="flex items-center gap-2 text-sm text-muted"><CalendarX className="size-4" aria-hidden />No hay planes este día.</p>}
          {dayEvents.map((e) => (
            <button
              key={e.id}
              type="button"
              onClick={() => onSelectEvent(e.id)}
              style={{ '--cat': colors.get(e.categoryId)?.color } as CSSProperties}
              className="cal-chip block min-h-14 text-left"
            >
              <span className="block font-bold">{e.name}</span>
              <span className="block text-sm text-muted">{formatTime(e.time)}, {e.venueName}</span>
            </button>
          ))}
          {onCreateOnDate && <Button variant="outline" size="sm" onClick={() => onCreateOnDate(selected)}>Crear plan este día</Button>}
        </div>
      )}
    </section>
  )
}
