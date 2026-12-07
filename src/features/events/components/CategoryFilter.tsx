import { cn } from '@/lib/utils/cn'
import type { EventCategory } from '@/types'

interface Props {
  categories: EventCategory[]
  value: string | null
  onChange: (id: string | null) => void
}

/** Filtro y leyenda de colores del calendario a la vez. */
export function CategoryFilter({ categories, value, onChange }: Props) {
  const chip = 'inline-flex items-center gap-2 rounded-full border px-3.5 py-2 text-sm font-semibold'
  const active = 'border-primary bg-primary text-primary-foreground'
  return (
    <div className="flex flex-wrap gap-2" role="group" aria-label="Filtrar por tipo de evento">
      <button type="button" aria-pressed={value === null} onClick={() => onChange(null)} className={cn(chip, 'bg-surface', value === null && active)}>Todos</button>
      {categories.map((c) => (
        <button key={c.id} type="button" aria-pressed={value === c.id} onClick={() => onChange(value === c.id ? null : c.id)}
          className={cn(chip, 'bg-surface', value === c.id && active)}>
          <span className="size-2.5 rounded-full" style={{ background: c.color }} aria-hidden />{c.name}
        </button>
      ))}
    </div>
  )
}
