import { Ridge } from '@/components/layout/Ridge'
import { Button } from '@/components/ui/button'
import { capitalize, formatDate, formatTime } from '@/lib/utils/format'
import type { EventCategory } from '@/types'
import type { SportEvent } from '../types'
import { spotsLeft } from '../types/status'

export function NextPlan({ event, category, onOpen }: { event?: SportEvent; category?: EventCategory; onOpen: (id: string) => void }) {
  return (
    <section className="relative overflow-hidden rounded-3xl bg-[#0f5c4a] text-white">
      <div className="space-y-2 p-5 pb-2">
        <h2 className="text-base font-semibold text-[#f4c44e]">{event ? 'El siguiente plan' : 'Sin planes a la vista'}</h2>
        {event ? (
          <>
            <p className="font-display text-3xl leading-tight font-extrabold">{event.name}</p>
            <p className="text-white/85">{capitalize(formatDate(event.date))}, {formatTime(event.time)}</p>
            <p className="text-white/85">{category?.name} en {event.venueName}</p>
            <div className="pt-2">
              <Button variant="accent" onClick={() => onOpen(event.id)}>
                {spotsLeft(event) === 0 ? 'Ver el plan' : `Ver plan (${spotsLeft(event)} cupos)`}
              </Button>
            </div>
          </>
        ) : <p className="text-white/85">Vuelve pronto: aquí aparecerá el próximo encuentro.</p>}
      </div>
      <Ridge className="block h-16 w-full text-[#08392e]" />
    </section>
  )
}
