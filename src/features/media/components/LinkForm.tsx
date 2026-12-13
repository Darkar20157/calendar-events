import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { Button } from '@/components/ui/button'
import { Field, Input } from '@/components/ui/field'
import { useAddLink } from '../hooks/useMediaLinks'
import { linkSchema, type LinkValues } from '../schemas/link.schema'

export function LinkForm({ eventId }: { eventId: string }) {
  const add = useAddLink(eventId)
  const { register, handleSubmit, reset, formState: { errors } } = useForm<LinkValues>({
    resolver: zodResolver(linkSchema),
    defaultValues: { title: '', url: '' },
  })
  const submit = handleSubmit((values) => add.mutate(values, { onSuccess: () => reset() }))

  return (
    <form onSubmit={submit} noValidate className="space-y-3 rounded-2xl bg-surface-2 p-4">
      <h3 className="font-bold">Agregar carpeta de Drive o MEGA</h3>
      <Field label="Nombre" error={errors.title?.message}>{(p) => <Input {...p} {...register('title')} placeholder="Fotos del partido" />}</Field>
      <Field label="Enlace" error={errors.url?.message} hint="En Drive, comparte la carpeta con «Cualquier persona con el enlace». En MEGA, copia el enlace de la carpeta.">
        {(p) => <Input type="url" inputMode="url" {...p} {...register('url')} placeholder="https://drive.google.com/drive/folders/..." />}
      </Field>
      <p className="text-sm text-muted">Confirma que tienes autorización de las personas que aparecen para compartir este contenido.</p>
      <Button type="submit" loading={add.isPending}>Agregar enlace</Button>
    </form>
  )
}
