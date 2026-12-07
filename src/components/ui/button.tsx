import { Slot } from '@radix-ui/react-slot'
import { cva, type VariantProps } from 'class-variance-authority'
import { LoaderCircle } from 'lucide-react'
import type { ComponentProps } from 'react'
import { cn } from '@/lib/utils/cn'

const variants = cva(
  'inline-flex items-center justify-center gap-2 rounded-full font-semibold transition active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-4 [&_svg]:shrink-0',
  {
    variants: {
      variant: {
        primary: 'bg-primary text-primary-foreground hover:brightness-110',
        accent: 'bg-accent text-accent-foreground hover:brightness-110',
        outline: 'border bg-surface hover:bg-surface-2',
        ghost: 'hover:bg-surface-2',
        danger: 'bg-danger text-danger-foreground hover:brightness-110',
      },
      size: { sm: 'h-9 px-3 text-sm', md: 'h-11 px-5 text-sm', icon: 'size-10' },
    },
    defaultVariants: { variant: 'primary', size: 'md' },
  },
)

type Props = ComponentProps<'button'> & VariantProps<typeof variants> & { asChild?: boolean; loading?: boolean }

export function Button({ className, variant, size, asChild, loading, children, disabled, type = 'button', ...props }: Props) {
  const classes = cn(variants({ variant, size }), className)
  if (asChild) return <Slot className={classes} {...props}>{children}</Slot>
  return (
    <button type={type} className={classes} disabled={disabled || loading} {...props}>
      {loading && <LoaderCircle className="animate-spin" aria-hidden />}
      {children}
    </button>
  )
}
