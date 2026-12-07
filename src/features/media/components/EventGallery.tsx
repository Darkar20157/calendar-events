import { Images, Trash2 } from 'lucide-react'
import { env } from '@/app/config/env'
import { MediaGrid } from '@/components/media/MediaGrid'
import { Button } from '@/components/ui/button'
import { ConfirmDialog } from '@/components/ui/confirm-dialog'
import { Skeleton } from '@/components/ui/skeleton'
import { EmptyState } from '@/components/ui/state'
import { useMedia, useRemoveMedia } from '../hooks/useMedia'
import { MediaUploader } from './MediaUploader'

export function EventGallery({ eventId, eventName, canManage }: { eventId: string; eventName: string; canManage: boolean }) {
  const { data, isPending, isError } = useMedia(eventId)
  const remove = useRemoveMedia(eventId)

  return (
    <div className="space-y-4">
      {canManage && <MediaUploader eventId={eventId} />}
      {isPending && <Skeleton className="h-48" />}
      {isError && <p role="alert" className="text-danger">No pudimos cargar la galería.</p>}
      {data?.length === 0 && <EmptyState icon={Images} title="Todavía no hay fotos ni videos" description="Se publican después del encuentro." />}
      {data && data.length > 0 && (
        <MediaGrid
          items={data}
          renderAction={canManage ? (item) => (
            <ConfirmDialog
              title="Eliminar archivo"
              description={`${item.fileName} se borrará de forma permanente.`}
              confirmLabel="Eliminar"
              onConfirm={() => remove.mutate(item)}
              trigger={<Button variant="ghost" size="icon" aria-label={`Eliminar ${item.fileName}`}><Trash2 aria-hidden /></Button>}
            />
          ) : undefined}
        />
      )}
      {!canManage && data && data.length > 0 && (
        <p className="text-sm text-muted">
          ¿Apareces en un archivo y quieres que lo retiremos?{' '}
          {env.contactEmail ? (
            <a className="font-semibold text-accent underline" href={`mailto:${env.contactEmail}?subject=${encodeURIComponent(`Retirar contenido de "${eventName}"`)}`}>Pide el retiro</a>
          ) : 'Escríbele al organizador del plan.'}
        </p>
      )}
    </div>
  )
}
