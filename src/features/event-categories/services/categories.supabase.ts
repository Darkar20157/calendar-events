import { getSupabase } from '@/lib/supabase/client'
import { toAppError } from '@/lib/supabase/errors'
import type { CategoriesService } from './categories.service'

const table = () => getSupabase().from('event_categories')

export const supabaseCategories: CategoriesService = {
  async list() {
    const { data, error } = await table().select('id, name, color').order('name')
    if (error) throw toAppError(error, 'No pudimos cargar los tipos de evento.')
    return data
  },
  async create(input) {
    const { error } = await table().insert(input)
    if (error) throw toAppError(error)
  },
  async update(id, input) {
    const { error } = await table().update(input).eq('id', id).select('id').single()
    if (error) throw toAppError(error)
  },
  async remove(id) {
    const { error } = await table().delete().eq('id', id).select('id').single()
    if (error) throw toAppError(error)
  },
}
