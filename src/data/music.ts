import type { Instrument, MusicGroup, TimelineEntry } from '../types/music'
import { content } from '../content'

export const instruments: Instrument[] = content.instruments.items.map((instrument) => ({ ...instrument }))

export const timeline: TimelineEntry[] = instruments.map((instrument) => ({
  year: instrument.startedIn,
  instrument: instrument.name,
  description: instrument.relationship,
  status: instrument.status,
}))

export const groups: MusicGroup[] = content.groups.items

export const currentActivities = content.currentActivities

export const instrumentOptions = instruments.map((instrument) => instrument.name)
