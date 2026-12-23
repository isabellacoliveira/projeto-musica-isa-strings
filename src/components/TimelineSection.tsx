import { content } from '../content'
import { timeline } from '../data/music'
import { SectionHeading } from './SectionHeading'

export function TimelineSection() {
  return (
    <section className="content-section timeline-section" id="trajetoria">
      <SectionHeading eyebrow={content.timeline.eyebrow} title={content.timeline.title} description={content.timeline.description} />
      <ol className="timeline">
        {timeline.map((entry) => (
          <li key={entry.instrument}>
            <article className="timeline-card">
              <div className="timeline-card-top">
                <span className="timeline-year">{entry.year}</span>
                <span className="timeline-status">{entry.status}</span>
              </div>
              <h3>{entry.instrument}</h3>
              <p>{entry.description}</p>
            </article>
          </li>
        ))}
      </ol>
    </section>
  )
}