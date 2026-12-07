import { Trash2, Users } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { ConfirmDialog } from '@/components/ui/confirm-dialog'
import { Skeleton } from '@/components/ui/skeleton'
import { EmptyState } from '@/components/ui/state'
import { useParticipants, useRemoveParticipant } from '../hooks/useParticipants'

export function ParticipantList({ eventId, canManage }: { eventId: string; canManage: boolean }) {
  const { data, isPending, isError } = useParticipants(eventId)
  const remove = useRemoveParticipant(eventId)

  if (isPending) return <Skeleton className="h-40" />
  if (isError) return <p role="alert" className="text-danger">No pudimos cargar los inscritos.</p>
  if (!data.length) return <EmptyState icon={Users} title="Aún no hay inscritos" description="La primera persona en confirmar aparecerá aquí." />

  return (
    <ol className="divide-y rounded-2xl border">
      {data.map((p, i) => (
        <li key={p.id} className="flex min-h-12 items-center gap-3 px-4 py-1.5">
          <span className="w-6 font-display font-bold text-muted">{i + 1}</span>
          <span className="min-w-0 flex-1 truncate">{p.fullName}</span>
          {canManage && (
            <ConfirmDialog
              title="Eliminar participante"
              description={`${p.fullName} saldrá de la lista y se liberará su cupo.`}
              confirmLabel="Eliminar"
              onConfirm={() => remove.mutate(p.id)}
              trigger={<Button variant="ghost" size="icon" aria-label={`Eliminar a ${p.fullName}`}><Trash2 aria-hidden /></Button>}
            />
          )}
        </li>
      ))}
    </ol>
  )
}
