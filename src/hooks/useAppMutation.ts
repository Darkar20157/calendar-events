import { useMutation, useQueryClient, type QueryKey } from '@tanstack/react-query'
import { toast } from 'sonner'
import { errorMessage } from '@/lib/utils/errors'

interface Options<TVars> {
  mutationFn: (vars: TVars) => Promise<unknown>
  invalidates: QueryKey[]
  success: string
}

/** Mutación con el comportamiento común: refrescar datos y avisar el resultado. */
export function useAppMutation<TVars>({ mutationFn, invalidates, success }: Options<TVars>) {
  const client = useQueryClient()
  return useMutation({
    mutationFn,
    onSuccess: () => toast.success(success),
    onError: (error) => toast.error(errorMessage(error)),
    onSettled: () => Promise.all(invalidates.map((queryKey) => client.invalidateQueries({ queryKey }))),
  })
}
