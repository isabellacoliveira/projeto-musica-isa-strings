import type { Instrument, MusicGroup, TimelineEntry } from '../types/music'
import { content, format } from '../content'

export const instruments: Instrument[] = content.instruments.items.map((instrument) => ({ ...instrument }))

export const timeline: TimelineEntry[] = instruments.map((instrument) => ({
  year: instrument.startedIn,
  instrument: instrument.name,
  title: format(content.timeline.entryTitle, { instrument: instrument.name }),
  description: content.timeline.entryDescription,
}))

export const groups: MusicGroup[] = content.groups.items

export const currentActivities = content.currentActivities

export const instrumentOptions = instruments.map((instrument) => instrument.name)
