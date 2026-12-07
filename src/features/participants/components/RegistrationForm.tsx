import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { Button } from '@/components/ui/button'
import { Field, Input } from '@/components/ui/field'
import { useRegister } from '../hooks/useParticipants'
import { registrationSchema, type RegistrationValues } from '../schemas/registration.schema'

export function RegistrationForm({ eventId }: { eventId: string }) {
  const registration = useRegister(eventId)
  const { register, handleSubmit, reset, formState: { errors } } = useForm<RegistrationValues>({
    resolver: zodResolver(registrationSchema),
    defaultValues: { fullName: '', confirmed: false, website: '' },
  })

  const submit = handleSubmit(({ fullName }) => registration.mutate(fullName, { onSuccess: () => reset() }))

  return (
    <form onSubmit={submit} noValidate className="space-y-3 rounded-2xl bg-surface-2 p-4">
      <h3 className="text-lg font-bold">Únete a este plan</h3>
      <Field label="Nombre del participante" error={errors.fullName?.message}>
        {(p) => <Input {...p} {...register('fullName')} autoComplete="name" placeholder="Nombre y apellido" />}
      </Field>
      <input {...register('website')} tabIndex={-1} autoComplete="off" aria-hidden className="absolute -left-[9999px]" />
      <label className="flex items-start gap-3 text-sm">
        <input type="checkbox" {...register('confirmed')} className="mt-0.5 size-5 accent-[var(--primary)]" />
        <span>Confirmo que voy a participar y que mi nombre aparezca en la lista de inscritos.</span>
      </label>
      {errors.confirmed && <p role="alert" className="text-sm text-danger">{errors.confirmed.message}</p>}
      <Button type="submit" variant="accent" loading={registration.isPending} className="w-full">Confirmar participación</Button>
    </form>
  )
}
