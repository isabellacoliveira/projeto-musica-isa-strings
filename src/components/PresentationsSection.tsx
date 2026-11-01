import { useState } from 'react'
import { content, format } from '../content'
import presentationsData from '../data/apresentacoes.json'
import type { Presentation } from '../types/music'
import { SectionHeading } from './SectionHeading'

const presentations = presentationsData.apresentacoes as Presentation[]
const years = Array.from({ length: content.presentations.yearCount }, (_, index) => content.presentations.firstYear + index)
const presentationImages = import.meta.glob<string>('../assets/apresentacoes/*', { eager: true, import: 'default', query: '?url' })

function presentationTitle(presentation: Presentation) {
  return presentation.titulo || presentation.grupo
}

function presentationImage(presentation: Presentation) {
  return presentation.imagem ? presentationImages[`../assets/apresentacoes/${presentation.imagem}`] : undefined
}
 
export function PresentationsSection() {
  const [selectedYear, setSelectedYear] = useState(content.presentations.defaultYear)
  const filteredPresentations = presentations.filter((presentation) => presentation.ano === selectedYear)

  return <section className="content-section presentations-section" id="apresentacoes"><SectionHeading eyebrow={content.presentations.eyebrow} title={content.presentations.title} description={content.presentations.description} /><div className="presentation-filters" aria-label={content.presentations.filterLabel}>{years.map((year) => <button className={selectedYear === year ? 'is-active' : ''} type="button" key={year} aria-pressed={selectedYear === year} onClick={() => setSelectedYear(year)}>{year}</button>)}</div>{filteredPresentations.length ? <div className="presentation-grid">{filteredPresentations.map((presentation) => <article className="presentation-card" key={`${presentation.ano}-${presentation.mes}-${presentationTitle(presentation)}-${presentation.local}`}><div className="presentation-image">{presentationImage(presentation) ? <img src={presentationImage(presentation)} alt={presentationTitle(presentation)} /> : <span>{content.presentations.imagePlaceholder[0]}<br />{content.presentations.imagePlaceholder[1]}</span>}</div><div className="presentation-card-body"><p>{format(content.presentations.dateTemplate, { month: presentation.mes, year: presentation.ano })}</p><h3>{presentationTitle(presentation)}</h3><span>{presentation.instrumento}</span><p className="presentation-place">{presentation.local}, {presentation.cidade}</p>{presentation.grupo && presentation.titulo && <p className="presentation-group">{format(content.presentations.withGroup, { group: presentation.grupo })}</p>}</div></article>)}</div> : <p className="presentations-empty">{format(content.presentations.empty, { year: selectedYear })}</p>}</section>
}