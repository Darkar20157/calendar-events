import { useQuery } from '@tanstack/react-query'
import { useAppMutation } from '@/hooks/useAppMutation'
import { queryKeys } from '@/lib/utils/queryKeys'
import { eventsService } from '../services/events.service'
import type { EventInput } from '../types'

export const useEvents = () => useQuery({ queryKey: queryKeys.events, queryFn: () => eventsService.list() })

export const useSaveEvent = () =>
  useAppMutation({
    mutationFn: ({ id, input }: { id?: string; input: EventInput }) =>
      id ? eventsService.update(id, input) : eventsService.create(input),
    invalidates: [queryKeys.events],
    success: 'Plan guardado',
  })

export const useDeleteEvent = () =>
  useAppMutation({
    mutationFn: (id: string) => eventsService.remove(id),
    invalidates: [queryKeys.events],
    success: 'Plan eliminado',
  })
