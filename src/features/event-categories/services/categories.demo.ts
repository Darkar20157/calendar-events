import { demoDb, saveDemo, snapshot } from '@/lib/demo/db'
import { AppError } from '@/lib/utils/errors'
import { normalizeName } from '@/lib/utils/format'
import type { CategoriesService } from './categories.service'

function assertUnique(name: string, ignoreId?: string) {
  if (demoDb().categories.some((c) => c.id !== ignoreId && normalizeName(c.name) === normalizeName(name))) {
    throw new AppError('Ya existe un tipo de evento con ese nombre.')
  }
}

export const demoCategories: CategoriesService = {
  async list() {
    return snapshot(demoDb().categories).sort((a, b) => a.name.localeCompare(b.name, 'es'))
  },
  async create(input) {
    assertUnique(input.name)
    demoDb().categories.push({ id: crypto.randomUUID(), ...input })
    saveDemo()
  },
  async update(id, input) {
    assertUnique(input.name, id)
    const db = demoDb()
    db.categories = db.categories.map((c) => (c.id === id ? { id, ...input } : c))
    saveDemo()
  },
  async remove(id) {
    const db = demoDb()
    if (db.events.some((e) => e.categoryId === id)) throw new AppError('No se puede eliminar porque hay planes que lo usan.')
    db.categories = db.categories.filter((c) => c.id !== id)
    saveDemo()
  },
}
