import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { toast } from 'sonner'
import { z } from 'zod'
import { APP_CONFIG } from '@/app/config/app.config'
import { env } from '@/app/config/env'
import { Button } from '@/components/ui/button'
import { Field, Input } from '@/components/ui/field'
import { errorMessage } from '@/lib/utils/errors'
import { useAdminSession } from '../hooks/useAdminSession'

const schema = z.object({ email: z.email('Escribe un correo válido.'), password: z.string().min(1, 'Escribe la contraseña.') })

export function LoginForm() {
  const { signIn } = useAdminSession()
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<z.infer<typeof schema>>({
    resolver: zodResolver(schema),
    defaultValues: { email: '', password: '' },
  })
  const submit = handleSubmit(async ({ email, password }) => {
    try {
      await signIn(email, password)
    } catch (error) {
      toast.error(errorMessage(error))
    }
  })

  return (
    <form onSubmit={submit} noValidate className="mx-auto max-w-sm space-y-4 rounded-3xl border bg-surface p-6">
      <h1 className="text-2xl font-extrabold">Entrar al panel</h1>
      {env.isDemo && (
        <p className="rounded-xl bg-surface-2 p-3 text-sm">Demo: <b>{APP_CONFIG.demoAdmin.email}</b> / <b>{APP_CONFIG.demoAdmin.password}</b></p>
      )}
      <Field label="Correo" error={errors.email?.message}>{(p) => <Input type="email" autoComplete="username" {...p} {...register('email')} />}</Field>
      <Field label="Contraseña" error={errors.password?.message}>{(p) => <Input type="password" autoComplete="current-password" {...p} {...register('password')} />}</Field>
      <Button type="submit" loading={isSubmitting} className="w-full">Entrar</Button>
    </form>
  )
}
