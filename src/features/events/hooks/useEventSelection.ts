import { useSearchParams } from 'react-router'

/** El panel abierto vive en la URL: se puede compartir el enlace de un plan y funciona "atrás". */
export function useEventSelection() {
  const [params, setParams] = useSearchParams()
  const set = (next: Record<string, string>) => setParams(next, { preventScrollReset: true })

  return {
    eventId: params.get('evento'),
    isEditing: params.get('modo') === 'editar',
    isCreating: params.has('nuevo'),
    newDate: params.get('nuevo') || '',
    open: (id: string) => set({ evento: id }),
    edit: (id: string) => set({ evento: id, modo: 'editar' }),
    create: (date = '') => set({ nuevo: date }),
    close: () => setParams({}, { preventScrollReset: true, replace: true }),
  }
}
