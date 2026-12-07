import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { Button } from '@/components/ui/button'
import { Field, Input, Select } from '@/components/ui/field'
import { useCategories } from '@/features/event-categories/hooks/useCategories'
import { useSaveEvent } from '../hooks/useEvents'
import { eventFormSchema, toEventInput, toFormValues, type EventFormValues } from '../schemas/event.schema'
import type { SportEvent } from '../types'
import { LEVEL_LABELS, PARTICIPATION_LABELS } from '../types/labels'

const options = (labels: Record<string, string>) =>
  Object.entries(labels).map(([value, label]) => <option key={value} value={value}>{label}</option>)

/** Formulario único para crear y editar. */
export function EventForm({ event, defaultDate, onDone }: { event?: SportEvent; defaultDate?: string; onDone: () => void }) {
  const categories = useCategories()
  const save = useSaveEvent()
  const { register, handleSubmit, formState: { errors } } = useForm<EventFormValues>({
    resolver: zodResolver(eventFormSchema),
    defaultValues: toFormValues(event, defaultDate),
  })

  const submit = handleSubmit((values) => save.mutate({ id: event?.id, input: toEventInput(values) }, { onSuccess: onDone }))

  // El selector necesita sus opciones antes de montarse para mostrar el valor actual.
  if (categories.isPending) return <p className="py-8 text-center text-muted">Cargando formulario…</p>

  return (
    <form onSubmit={submit} noValidate className="grid gap-4 sm:grid-cols-2">
      <Field label="Nombre del evento" error={errors.name?.message} className="sm:col-span-2">
        {(p) => <Input {...p} {...register('name')} placeholder="Fútbol 5 del viernes" />}
      </Field>
      <Field label="Fecha" error={errors.date?.message}>{(p) => <Input type="date" {...p} {...register('date')} />}</Field>
      <Field label="Hora" error={errors.time?.message}>{(p) => <Input type="time" {...p} {...register('time')} />}</Field>
      <Field label="Nombre del lugar" error={errors.venueName?.message} className="sm:col-span-2">
        {(p) => <Input {...p} {...register('venueName')} placeholder="Parque Deportivo" />}
      </Field>
      <Field label="Coordenadas o enlace de Google Maps" hint="Opcional. Ejemplo: 4.4389, -75.2322" error={errors.location?.message} className="sm:col-span-2">
        {(p) => <Input {...p} {...register('location')} />}
      </Field>
      <Field label="Tipo de evento" error={errors.categoryId?.message} hint={categories.data?.length ? undefined : 'Primero crea un tipo en "Tipos de evento".'}>
        {(p) => (
          <Select {...p} {...register('categoryId')}>
            <option value="">Elige un tipo</option>
            {categories.data?.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
          </Select>
        )}
      </Field>
      <Field label="Participación" error={errors.participation?.message}>
        {(p) => <Select {...p} {...register('participation')}>{options(PARTICIPATION_LABELS)}</Select>}
      </Field>
      <Field label="Nivel" error={errors.level?.message}>
        {(p) => <Select {...p} {...register('level')}>{options(LEVEL_LABELS)}</Select>}
      </Field>
      <Field label="Cupo máximo" error={errors.maxParticipants?.message}>
        {(p) => <Input type="number" min={1} max={500} inputMode="numeric" {...p} {...register('maxParticipants', { valueAsNumber: true })} />}
      </Field>
      <div className="flex justify-end gap-2 pt-2 sm:col-span-2">
        <Button variant="outline" onClick={onDone}>Cancelar</Button>
        <Button type="submit" loading={save.isPending}>{event ? 'Guardar cambios' : 'Crear plan'}</Button>
      </div>
    </form>
  )
}
