/** Error con un mensaje que se puede mostrar tal cual en pantalla. */
export class AppError extends Error {}

export const errorMessage = (error: unknown): string =>
  error instanceof AppError ? error.message : 'Algo salió mal. Intenta de nuevo.'
