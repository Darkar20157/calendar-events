export const queryKeys = {
  categories: ['categories'] as const,
  events: ['events'] as const,
  participants: (eventId: string) => ['participants', eventId] as const,
  media: (eventId: string) => ['media', eventId] as const,
}
