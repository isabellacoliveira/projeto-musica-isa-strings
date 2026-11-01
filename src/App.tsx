import { ArrowDownRight, AtSign, Guitar, Menu, Play, X } from 'lucide-react'
import { useState } from 'react'
import { content } from './content'
import { site } from './data/site'
import './App.css'
import { InstrumentsSection } from './components/InstrumentsSection'
import { MusicRequestForm } from './components/MusicRequestForm'
import { PresentationsSection } from './components/PresentationsSection'
import { TimelineSection } from './components/TimelineSection'
import { VideosSection } from './components/VideosSection'

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <main>
      <header className="site-header">
        <a className="wordmark" href="#inicio" aria-label={content.site.wordmarkLabel}>
          isa<span>.</span>strings
        </a>
        <nav className={isMenuOpen ? 'navigation is-open' : 'navigation'} aria-label={content.header.navLabel}>
          {content.header.links.map((link) => <a key={link.href} href={link.href} onClick={() => setIsMenuOpen(false)}>{link.label}</a>)}
        </nav>
        <a className="header-social" href={site.instagramUrl} target="_blank" rel="noreferrer" aria-label={content.site.instagramLabel}>
          <AtSign size={18} />
        </a>
        <button className="menu-button" type="button" aria-label={isMenuOpen ? content.header.closeMenu : content.header.openMenu} aria-expanded={isMenuOpen} onClick={() => setIsMenuOpen(!isMenuOpen)}>
          {isMenuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </header>

      <section className="hero-section" id="inicio" aria-labelledby="hero-title">
        <div className="hero-copy">
          <p className="eyebrow">{content.hero.eyebrow}</p>
          <h1 id="hero-title">{site.name}</h1>
          <p className="hero-title">{site.title}</p>
          <p className="hero-description">{site.description}</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#trajetoria">{content.hero.primaryButton} <ArrowDownRight size={18} /></a>
            <a className="button button-secondary" href="#videos"><Play size={16} fill="currentColor" /> {content.hero.secondaryButton}</a>
          </div>
        </div>
        <div className="hero-portrait" aria-label={content.hero.portraitLabel}>
          {site.profileImage ? <img src={site.profileImage} alt={content.hero.portraitAlt} /> : <div className="portrait-placeholder"><div className="placeholder-violin"><Guitar aria-hidden="true" size={126} strokeWidth={1.1} /><span>{content.hero.placeholderText[0]}<br />{content.hero.placeholderText[1]}</span></div></div>}
        </div>
        <a className="scroll-prompt" href="#trajetoria">{content.hero.scrollPrompt} <ArrowDownRight size={18} /></a>
      </section>
      <TimelineSection />
      <InstrumentsSection />
      <PresentationsSection />
      <VideosSection />
      <MusicRequestForm />
      <footer><a className="wordmark" href="#inicio">isa<span>.</span>strings</a><p>{content.footer.tagline}</p><a href={site.instagramUrl} target="_blank" rel="noreferrer">{content.site.instagramHandle}</a></footer>
    </main>
  )
}

export default App
