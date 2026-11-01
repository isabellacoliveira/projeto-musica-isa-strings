import { Send } from 'lucide-react'
import { useState } from 'react'
import { content } from '../content'
import { instrumentOptions } from '../data/music'
import { isMusicRequestConfigured, musicRequestService } from '../services/musicRequestService'
import type { MusicRequest } from '../types/music'
import { SectionHeading } from './SectionHeading'

const initialRequest: MusicRequest = { name: '', instagram: '', artist: '', song: '', instrument: '', message: '' }

export function MusicRequestForm() {
  const [request, setRequest] = useState(initialRequest)
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [error, setError] = useState('')

  function updateField(field: keyof MusicRequest, value: string) { setRequest((current) => ({ ...current, [field]: value })) }
  async function submitRequest(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!request.name || !request.instagram || !request.artist || !request.song || !request.instrument) { setError(content.request.errors.required); setStatus('error'); return }
    if (!musicRequestService) { setError(content.request.errors.notConfigured); setStatus('error'); return }
    setStatus('loading'); setError('')
    try { await musicRequestService.submit(request); setStatus('success'); setRequest(initialRequest) } catch { setStatus('error'); setError(content.request.errors.failed) }
  }

  return <section className="request-section" id="pedidos"><div className="request-inner"><SectionHeading eyebrow={content.request.eyebrow} title={content.request.title} description={content.request.description} /><form className="request-form" onSubmit={submitRequest} noValidate><div className="form-grid"><label>{content.request.fields.name}<input value={request.name} onChange={(event) => updateField('name', event.target.value)} required /></label><label>{content.request.fields.instagram}<input value={request.instagram} onChange={(event) => updateField('instagram', event.target.value)} placeholder={content.request.fields.instagramPlaceholder} required /></label><label>{content.request.fields.artist}<input value={request.artist} onChange={(event) => updateField('artist', event.target.value)} required /></label><label>{content.request.fields.song}<input value={request.song} onChange={(event) => updateField('song', event.target.value)} required /></label><label>{content.request.fields.instrument}<select value={request.instrument} onChange={(event) => updateField('instrument', event.target.value)} required><option value="">{content.request.fields.instrumentPlaceholder}</option>{instrumentOptions.map((instrument) => <option key={instrument}>{instrument}</option>)}</select></label><label className="message-field">{content.request.fields.message}<textarea value={request.message} onChange={(event) => updateField('message', event.target.value)} rows={3} /></label></div>{!isMusicRequestConfigured && <p className="form-message error" role="status">{content.request.errors.notConfigured}</p>}{status === 'success' && <p className="form-message success" role="status">{content.request.success}</p>}{status === 'error' && <p className="form-message error" role="alert">{error}</p>}<button className="button button-primary" type="submit" disabled={status === 'loading' || !isMusicRequestConfigured}>{status === 'loading' ? content.request.sending : content.request.submit} <Send size={16} /></button></form></div></section>
}