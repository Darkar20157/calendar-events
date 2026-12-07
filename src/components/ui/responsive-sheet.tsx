import * as Dialog from '@radix-ui/react-dialog'
import { X } from 'lucide-react'
import { useState, type ReactNode } from 'react'
import { Drawer } from 'vaul'
import { useMediaQuery } from '@/hooks/useMediaQuery'
import { Button } from './button'

interface Props {
  open: boolean
  onClose: () => void
  title: string
  description?: string
  children: ReactNode
}

/** Un solo contenedor: modal centrada en escritorio y drawer inferior en móviles y tablets. */
export function ResponsiveSheet({ open, onClose, title, description, children }: Props) {
  const isDesktop = useMediaQuery('(min-width: 1024px)')
  // El formato se fija mientras está abierto, para no perder lo escrito al girar la tablet.
  const [desktop, setDesktop] = useState(isDesktop)
  if (!open && desktop !== isDesktop) setDesktop(isDesktop)

  const onOpenChange = (next: boolean) => !next && onClose()
  const { Title, Description } = desktop ? Dialog : Drawer

  const body = (
    <>
      <header className="flex items-start gap-3 px-5 pt-4 pb-3">
        <div className="min-w-0 flex-1">
          <Title className="font-display text-2xl font-bold">{title}</Title>
          <Description className={description ? 'text-sm text-muted' : 'sr-only'}>{description ?? title}</Description>
        </div>
        <Button variant="ghost" size="icon" onClick={onClose} aria-label="Cerrar"><X aria-hidden /></Button>
      </header>
      <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 pb-[max(1.25rem,env(safe-area-inset-bottom))]">{children}</div>
    </>
  )

  if (desktop) {
    return (
      <Dialog.Root open={open} onOpenChange={onOpenChange}>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-40 bg-black/55 animate-[fade-in_150ms]" />
          <Dialog.Content className="fixed top-1/2 left-1/2 z-50 flex max-h-[88vh] w-[min(92vw,42rem)] -translate-x-1/2 -translate-y-1/2 flex-col rounded-3xl border bg-surface shadow-2xl animate-[pop-in_180ms_ease-out]">
            {body}
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    )
  }

  return (
    <Drawer.Root open={open} onOpenChange={onOpenChange}>
      <Drawer.Portal>
        <Drawer.Overlay className="fixed inset-0 z-40 bg-black/55" />
        <Drawer.Content className="fixed inset-x-0 bottom-0 z-50 flex max-h-[92dvh] flex-col rounded-t-3xl border-t bg-surface outline-none">
          <Drawer.Handle className="mt-3 shrink-0" />
          {body}
        </Drawer.Content>
      </Drawer.Portal>
    </Drawer.Root>
  )
}
