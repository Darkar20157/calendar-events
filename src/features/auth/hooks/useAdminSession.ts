import { useQuery, useQueryClient } from '@tanstack/react-query'
import { authService } from '../services/auth.service'

const KEY = ['admin-session'] as const

export function useAdminSession() {
  const client = useQueryClient()
  const query = useQuery({ queryKey: KEY, queryFn: () => authService.isAdmin(), staleTime: 60_000 })
  const refresh = () => client.invalidateQueries({ queryKey: KEY })

  return {
    isAdmin: query.data === true,
    isLoading: query.isPending,
    signIn: async (email: string, password: string) => {
      await authService.signIn(email, password)
      await refresh()
    },
    signOut: async () => {
      await authService.signOut()
      await refresh()
    },
  }
}
