import { z } from 'zod'

export const registrationSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(3, 'Escribe tu nombre (mínimo 3 letras).')
    .max(60, 'Máximo 60 caracteres.')
    .regex(/^[\p{L}\p{M} .'-]+$/u, 'Usa solo letras y espacios.'),
  confirmed: z.boolean().refine((v) => v, 'Marca la casilla para confirmar que vas.'),
  /** Campo trampa: las personas no lo ven; si llega lleno, es un bot. */
  website: z.string().max(0),
})

export type RegistrationValues = z.infer<typeof registrationSchema>
