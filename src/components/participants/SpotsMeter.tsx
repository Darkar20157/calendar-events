import { cn } from '@/lib/utils/cn'

const MAX_PEGS = 30

/** Cupos como una planilla de jugadores: cada marca es un puesto (o una proporción si hay muchos). */
export function SpotsMeter({ enrolled, max }: { enrolled: number; max: number }) {
  const left = Math.max(0, max - enrolled)
  const pegs = Math.min(max, MAX_PEGS)
  const filled = Math.min(pegs, max <= MAX_PEGS ? enrolled : Math.floor((enrolled / max) * pegs))
  return (
    <div className="space-y-1.5">
      <div className="flex flex-wrap gap-1" aria-hidden>
        {Array.from({ length: pegs }, (_, i) => (
          <span key={i} className={cn('h-4 w-2 rounded-full', i < filled ? 'bg-primary' : 'border border-primary/45')} />
        ))}
      </div>
      <p className="flex justify-between gap-3 text-sm">
        <span className="text-muted">{enrolled} de {max} inscritos</span>
        <span className={cn('font-bold', left === 0 ? 'text-danger' : left <= 3 ? 'text-warning' : 'text-success')}>
          {left === 0 ? 'Cupos llenos' : left === 1 ? 'Queda 1 cupo' : `Quedan ${left} cupos`}
        </span>
      </p>
    </div>
  )
}
