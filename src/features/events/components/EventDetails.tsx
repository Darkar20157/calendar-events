import * as Tabs from '@radix-ui/react-tabs'
import { CalendarDays, Gauge, Lock, Users } from 'lucide-react'
import { CategoryTag } from '@/components/events/CategoryTag'
import { LocationMap } from '@/components/maps/LocationMap'
import { SpotsMeter } from '@/components/participants/SpotsMeter'
import { EventGallery } from '@/features/media/components/EventGallery'
import { ParticipantList } from '@/features/participants/components/ParticipantList'
import { RegistrationForm } from '@/features/participants/components/RegistrationForm'
import { capitalize, formatDate, formatTime } from '@/lib/utils/format'
import type { EventCategory } from '@/types'
import type { SportEvent } from '../types'
import { LEVEL_LABELS, PARTICIPATION_LABELS } from '../types/labels'
import { hasStarted, spotsLeft } from '../types/status'

const tab = 'flex-1 rounded-full px-3 py-2 text-sm font-semibold data-[state=active]:bg-surface data-[state=active]:shadow'

export function EventDetails({ event, category, canManage }: { event: SportEvent; category?: EventCategory; canManage: boolean }) {
  const closed = hasStarted(event) ? 'Este plan ya empezó o terminó. Las inscripciones están cerradas.' : spotsLeft(event) === 0 ? 'Los cupos están llenos.' : null

  return (
    <Tabs.Root defaultValue="plan" className="space-y-4">
      <Tabs.List className="flex rounded-full bg-surface-2 p-1" aria-label="Secciones del plan">
        <Tabs.Trigger value="plan" className={tab}>El plan</Tabs.Trigger>
        <Tabs.Trigger value="people" className={tab}>Inscritos ({event.participantCount})</Tabs.Trigger>
        <Tabs.Trigger value="media" className={tab}>Galería</Tabs.Trigger>
      </Tabs.List>

      <Tabs.Content value="plan" className="space-y-5">
        <CategoryTag category={category} />
        <ul className="space-y-2 [&_li]:flex [&_li]:items-center [&_li]:gap-2.5 [&_svg]:size-5 [&_svg]:text-primary">
          <li><CalendarDays aria-hidden />{capitalize(formatDate(event.date))}, {formatTime(event.time)}</li>
          <li><Gauge aria-hidden />Nivel: {LEVEL_LABELS[event.level]}</li>
          <li><Users aria-hidden />{PARTICIPATION_LABELS[event.participation]}</li>
        </ul>
        <SpotsMeter enrolled={event.participantCount} max={event.maxParticipants} />
        {closed ? (
          <p className="flex items-center gap-2 rounded-2xl bg-surface-2 p-4 text-sm font-semibold"><Lock className="size-4 shrink-0" aria-hidden />{closed}</p>
        ) : (
          <RegistrationForm eventId={event.id} />
        )}
        <LocationMap venueName={event.venueName} latitude={event.latitude} longitude={event.longitude} mapsUrl={event.mapsUrl} />
      </Tabs.Content>
      <Tabs.Content value="people"><ParticipantList eventId={event.id} canManage={canManage} /></Tabs.Content>
      <Tabs.Content value="media"><EventGallery eventId={event.id} eventName={event.name} canManage={canManage} /></Tabs.Content>
    </Tabs.Root>
  )
}
