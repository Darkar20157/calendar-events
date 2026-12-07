import { useQuery } from '@tanstack/react-query'
import { useAppMutation } from '@/hooks/useAppMutation'
import { queryKeys } from '@/lib/utils/queryKeys'
import { categoriesService } from '../services/categories.service'
import type { CategoryInput } from '../types'

export const useCategories = () => useQuery({ queryKey: queryKeys.categories, queryFn: () => categoriesService.list() })

export const useSaveCategory = () =>
  useAppMutation({
    mutationFn: ({ id, input }: { id?: string; input: CategoryInput }) =>
      id ? categoriesService.update(id, input) : categoriesService.create(input),
    invalidates: [queryKeys.categories],
    success: 'Tipo de evento guardado',
  })

export const useDeleteCategory = () =>
  useAppMutation({
    mutationFn: (id: string) => categoriesService.remove(id),
    invalidates: [queryKeys.categories],
    success: 'Tipo de evento eliminado',
  })
