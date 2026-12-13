import { ExternalLink, FolderOpen, Trash2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { ConfirmDialog } from '@/components/ui/confirm-dialog'
import { useMediaLinks, useRemoveLink } from '../hooks/useMediaLinks'
import { PROVIDER_LABELS } from '../schemas/link.schema'

export function LinkList({ eventId, canManage }: { eventId: string; canManage: boolean }) {
  const { data } = useMediaLinks(eventId)
  const remove = useRemoveLink(eventId)
  if (!data?.length) return null

  return (
    <section className="space-y-2">
      <h3 className="text-lg font-bold">Carpetas para descargar</h3>
      <ul className="divide-y rounded-2xl border">
        {data.map((link) => (
          <li key={link.id} className="flex items-center gap-3 px-4 py-2">
            <FolderOpen className="size-5 shrink-0 text-primary" aria-hidden />
            <div className="min-w-0 flex-1">
              <p className="truncate font-semibold">{link.title}</p>
              <p className="text-xs text-muted">{PROVIDER_LABELS[link.provider]}</p>
            </div>
            <Button asChild variant="outline" size="sm">
              <a href={link.url} target="_blank" rel="noopener noreferrer"><ExternalLink aria-hidden />Abrir</a>
            </Button>
            {canManage && (
              <ConfirmDialog title="Eliminar enlace" description={`Se quitará "${link.title}" de este plan. La carpeta original no se borra.`} confirmLabel="Eliminar"
                onConfirm={() => remove.mutate(link.id)}
                trigger={<Button variant="ghost" size="icon" aria-label={`Eliminar ${link.title}`}><Trash2 aria-hidden /></Button>} />
            )}
          </li>
        ))}
      </ul>
    </section>
  )
}
