import { Clock, MapPin } from 'lucide-react'
import type { CSSProperties, ReactNode } from 'react'
import { SpotsMeter } from '@/components/participants/SpotsMeter'
import { LEVEL_LABELS, PARTICIPATION_LABELS } from '@/features/events/types/labels'
import { formatDate, formatTime } from '@/lib/utils/format'
import type { EventCategory, SportEvent } from '@/types'
import { CategoryTag } from './CategoryTag'

interface Props {
  event: SportEvent
  category: EventCategory | undefined
  onOpen: () => void
  actions?: ReactNode
}

export function EventCard({ event, category, onOpen, actions }: Props) {
  return (
    <article
      style={{ '--cat': category?.color ?? 'var(--muted)' } as CSSProperties}
      className="relative flex flex-col overflow-hidden rounded-2xl border bg-surface transition-shadow hover:shadow-lg"
    >
      <div className="flex gap-4 p-4">
        <p className="flex h-20 w-16 shrink-0 flex-col items-center justify-center rounded-xl bg-[color-mix(in_srgb,var(--cat)_18%,transparent)] border-b-4 border-b-[var(--cat)]">
          <span className="font-display text-3xl leading-none font-extrabold">{formatDate(event.date, 'd')}</span>
          <span className="text-sm font-semibold">{formatDate(event.date, 'MMM')}</span>
        </p>
        <div className="min-w-0 space-y-1">
          <CategoryTag category={category} />
          <h3 className="text-lg leading-snug font-bold">
            {/* El botón se extiende a toda la tarjeta; las acciones quedan por encima. */}
            <button type="button" onClick={onOpen} className="text-left after:absolute after:inset-0">{event.name}</button>
          </h3>
          <p className="flex items-center gap-1.5 text-sm text-muted"><Clock className="size-4 shrink-0" aria-hidden />{formatDate(event.date, 'EEEE')}, {formatTime(event.time)}</p>
          <p className="flex items-center gap-1.5 text-sm text-muted"><MapPin className="size-4 shrink-0" aria-hidden /><span className="truncate">{event.venueName}</span></p>
        </div>
      </div>
      <div className="mt-auto space-y-3 px-4 pb-4">
        <p className="flex flex-wrap gap-2 text-xs font-semibold">
          <span className="rounded-md bg-surface-2 px-2 py-1">Nivel: {LEVEL_LABELS[event.level]}</span>
          <span className="rounded-md bg-surface-2 px-2 py-1">{PARTICIPATION_LABELS[event.participation]}</span>
        </p>
        <SpotsMeter enrolled={event.participantCount} max={event.maxParticipants} />
      </div>
      {actions && <div className="relative z-10 flex justify-end gap-2 border-t px-4 py-3">{actions}</div>}
    </article>
  )
}
