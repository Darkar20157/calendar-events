import { toDate } from '@/lib/utils/format'
import type { SportEvent } from '.'

export const spotsLeft = (event: SportEvent) => Math.max(0, event.maxParticipants - event.participantCount)
export const hasStarted = (event: SportEvent, now = new Date()) => toDate(event.date, event.time) <= now
export const compareByDate = (a: SportEvent, b: SportEvent) => `${a.date}${a.time}`.localeCompare(`${b.date}${b.time}`)
