import { content } from '../content'
import { timeline } from '../data/music'
import { SectionHeading } from './SectionHeading'

export function TimelineSection() {
  return <section className="content-section timeline-section" id="trajetoria"><SectionHeading eyebrow={content.timeline.eyebrow} title={content.timeline.title} description={content.timeline.description} /><ol className="timeline">{timeline.map((entry) => <li key={entry.instrument}><p>{entry.year}</p><div><span>{entry.instrument}</span><h3>{entry.title}</h3><p>{entry.description}</p></div></li>)}</ol></section>
}