import { useQuery } from '@tanstack/react-query'
import { useAppMutation } from '@/hooks/useAppMutation'
import { queryKeys } from '@/lib/utils/queryKeys'
import type { LinkValues } from '../schemas/link.schema'
import { linksService } from '../services/links.service'

export const useMediaLinks = (eventId: string) =>
  useQuery({ queryKey: queryKeys.mediaLinks(eventId), queryFn: () => linksService.list(eventId) })

export const useAddLink = (eventId: string) =>
  useAppMutation({
    mutationFn: (values: LinkValues) => linksService.add(eventId, values),
    invalidates: [queryKeys.mediaLinks(eventId)],
    success: 'Enlace agregado',
  })

export const useRemoveLink = (eventId: string) =>
  useAppMutation({
    mutationFn: (id: string) => linksService.remove(id),
    invalidates: [queryKeys.mediaLinks(eventId)],
    success: 'Enlace eliminado',
  })
