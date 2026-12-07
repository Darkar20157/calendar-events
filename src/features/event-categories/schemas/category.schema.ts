import { z } from 'zod'

export const categorySchema = z.object({
  name: z.string().trim().min(2, 'Usa al menos 2 caracteres.').max(40, 'Máximo 40 caracteres.'),
  color: z.string().regex(/^#[0-9a-f]{6}$/i, 'Elige un color.'),
})
