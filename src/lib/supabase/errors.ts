import { AppError } from '@/lib/utils/errors'

/** Códigos que debe lanzar la base de datos (ver docs/SUPABASE.md) → mensaje para la persona. */
const MESSAGES: Record<string, string> = {
  EVENT_FULL: 'Ya no quedan cupos para este plan.',
  DUPLICATE_PARTICIPANT: 'Ese nombre ya está inscrito en este plan.',
  EVENT_CLOSED: 'Las inscripciones de este plan ya cerraron.',
  INVALID_NAME: 'Escribe un nombre válido.',
  CAPACITY_BELOW_ENROLLED: 'Ya hay más inscritos que ese cupo.',
}

interface SupabaseFailure {
  message: string
  code?: string
}

export function toAppError(error: SupabaseFailure, fallback = 'No pudimos completar la acción. Intenta de nuevo.'): AppError {
  const known = Object.keys(MESSAGES).find((key) => error.message.includes(key))
  if (known) return new AppError(MESSAGES[known] ?? fallback)
  if (error.code === '23503') return new AppError('No se puede eliminar porque hay planes que lo usan.')
  if (error.code === '23505') return new AppError('Ya existe un registro con ese nombre.')
  if (error.code === '42501') return new AppError('No tienes permiso para hacer esto.')
  console.error(error)
  return new AppError(fallback)
}


