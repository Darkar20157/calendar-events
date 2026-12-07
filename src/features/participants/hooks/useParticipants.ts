import { useQuery } from '@tanstack/react-query'
import { useAppMutation } from '@/hooks/useAppMutation'
import { queryKeys } from '@/lib/utils/queryKeys'
import { participantsService } from '../services/participants.service'

export const useParticipants = (eventId: string) =>
  useQuery({ queryKey: queryKeys.participants(eventId), queryFn: () => participantsService.list(eventId) })

export const useRegister = (eventId: string) =>
  useAppMutation({
    mutationFn: (fullName: string) => participantsService.register(eventId, fullName),
    invalidates: [queryKeys.participants(eventId), queryKeys.events],
    success: '¡Listo! Quedaste inscrito',
  })

export const useRemoveParticipant = (eventId: string) =>
  useAppMutation({
    mutationFn: (id: string) => participantsService.remove(id),
    invalidates: [queryKeys.participants(eventId), queryKeys.events],
    success: 'Participante eliminado',
  })
