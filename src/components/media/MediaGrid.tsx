import { Download } from 'lucide-react'
import type { ReactNode } from 'react'
import { Button } from '@/components/ui/button'
import { formatBytes } from '@/lib/utils/format'
import type { MediaItem } from '@/types'

export function MediaGrid({ items, renderAction }: { items: MediaItem[]; renderAction?: (item: MediaItem) => ReactNode }) {
  return (
    <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
      {items.map((item) => (
        <li key={item.id} className="overflow-hidden rounded-2xl border">
          {item.kind === 'video' ? (
            <video src={item.url} controls preload="metadata" className="aspect-[4/3] w-full bg-black" />
          ) : (
            <a href={item.url} target="_blank" rel="noopener noreferrer">
              <img src={item.url} alt={item.fileName} loading="lazy" className="aspect-[4/3] w-full object-cover" />
            </a>
          )}
          <div className="flex items-center gap-2 px-3 py-2">
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold">{item.fileName}</p>
              <p className="text-xs text-muted">{item.kind === 'video' ? 'Video' : 'Foto'}, {formatBytes(item.sizeBytes)}</p>
            </div>
            <Button asChild variant="ghost" size="icon">
              <a href={item.downloadUrl} download={item.fileName} aria-label={`Descargar ${item.fileName}`}><Download aria-hidden /></a>
            </Button>
            {renderAction?.(item)}
          </div>
        </li>
      ))}
    </ul>
  )
}
