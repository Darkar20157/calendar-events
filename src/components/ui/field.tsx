import { useId, type ComponentProps, type ReactNode } from 'react'
import { cn } from '@/lib/utils/cn'

const control = 'h-11 w-full rounded-xl border bg-surface px-3 text-base sm:text-sm placeholder:text-muted/70 aria-invalid:border-danger'

export const Input = ({ className, ...props }: ComponentProps<'input'>) => <input className={cn(control, className)} {...props} />
export const Select = ({ className, ...props }: ComponentProps<'select'>) => <select className={cn(control, className)} {...props} />

interface FieldProps {
  label: string
  error?: string
  hint?: string
  className?: string
  children: (props: { id: string; 'aria-invalid': boolean; 'aria-describedby'?: string }) => ReactNode
}

/** Etiqueta + control + ayuda o error, con los atributos de accesibilidad conectados. */
export function Field({ label, error, hint, className, children }: FieldProps) {
  const id = useId()
  const message = error ?? hint
  return (
    <div className={cn('space-y-1.5', className)}>
      <label htmlFor={id} className="text-sm font-semibold">{label}</label>
      {children({ id, 'aria-invalid': Boolean(error), 'aria-describedby': message ? `${id}-msg` : undefined })}
      {message && <p id={`${id}-msg`} className={cn('text-sm', error ? 'text-danger' : 'text-muted')}>{message}</p>}
    </div>
  )
}
