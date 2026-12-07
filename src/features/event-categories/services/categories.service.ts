import { env } from '@/app/config/env'
import type { CategoryInput, EventCategory } from '../types'
import { demoCategories } from './categories.demo'
import { supabaseCategories } from './categories.supabase'

export interface CategoriesService {
  list(): Promise<EventCategory[]>
  create(input: CategoryInput): Promise<void>
  update(id: string, input: CategoryInput): Promise<void>
  remove(id: string): Promise<void>
}

export const categoriesService: CategoriesService = env.isDemo ? demoCategories : supabaseCategories
