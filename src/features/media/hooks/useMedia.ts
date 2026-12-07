import { useQuery } from '@tanstack/react-query'
import { useAppMutation } from '@/hooks/useAppMutation'
import { queryKeys } from '@/lib/utils/queryKeys'
import { mediaService } from '../services/media.service'
import type { MediaItem } from '../types'

export const useMedia = (eventId: string) =>
  useQuery({ queryKey: queryKeys.media(eventId), queryFn: () => mediaService.list(eventId) })

export const useUploadMedia = (eventId: string) =>
  useAppMutation({
    mutationFn: (files: File[]) => mediaService.upload(eventId, files),
    invalidates: [queryKeys.media(eventId)],
    success: 'Archivos subidos',
  })

export const useRemoveMedia = (eventId: string) =>
  useAppMutation({
    mutationFn: (item: MediaItem) => mediaService.remove(item),
    invalidates: [queryKeys.media(eventId)],
    success: 'Archivo eliminado',
  })
