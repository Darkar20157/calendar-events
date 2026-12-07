import type { CSSProperties } from 'react'
import type { EventCategory } from '@/types'

export function CategoryTag({ category }: { category: EventCategory | undefined }) {
  return (
    <span
      style={{ '--cat': category?.color ?? 'var(--muted)' } as CSSProperties}
      className="inline-flex items-center gap-1.5 rounded-full bg-[color-mix(in_srgb,var(--cat)_16%,transparent)] px-2.5 py-1 text-xs font-bold"
    >
      <span className="size-2 rounded-full bg-[var(--cat)]" aria-hidden />
      {category?.name ?? 'Sin tipo'}
    </span>
  )
}
