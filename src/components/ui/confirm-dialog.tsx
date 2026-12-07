import * as Alert from '@radix-ui/react-alert-dialog'
import type { ReactNode } from 'react'
import { Button } from './button'

interface Props {
  trigger: ReactNode
  title: string
  description: string
  confirmLabel: string
  onConfirm: () => void
}

export function ConfirmDialog({ trigger, title, description, confirmLabel, onConfirm }: Props) {
  return (
    <Alert.Root>
      <Alert.Trigger asChild>{trigger}</Alert.Trigger>
      <Alert.Portal>
        <Alert.Overlay className="fixed inset-0 z-[60] bg-black/55 animate-[fade-in_150ms]" />
        <Alert.Content className="fixed top-1/2 left-1/2 z-[70] w-[min(92vw,26rem)] -translate-x-1/2 -translate-y-1/2 rounded-2xl border bg-surface p-6 shadow-2xl">
          <Alert.Title className="font-display text-xl font-bold">{title}</Alert.Title>
          <Alert.Description className="mt-2 text-sm text-muted">{description}</Alert.Description>
          <div className="mt-6 flex flex-wrap justify-end gap-2">
            <Alert.Cancel asChild><Button variant="outline">Cancelar</Button></Alert.Cancel>
            <Alert.Action asChild><Button variant="danger" onClick={onConfirm}>{confirmLabel}</Button></Alert.Action>
          </div>
        </Alert.Content>
      </Alert.Portal>
    </Alert.Root>
  )
}
