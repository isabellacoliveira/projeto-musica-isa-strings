import catalog from '../data/youtube-catalog.json'
import type { Video } from '../types/music'

type CatalogVideo = {
  videoId: string
  title: string
  publishedAt: string
  url: string
  thumbnail: string
}

const instruments = new Map(catalog.map((video) => [video.videoId, video.instrumento]))

function isCatalogVideo(value: unknown): value is CatalogVideo {
  if (typeof value !== 'object' || value === null) return false
  const video = value as Record<string, unknown>
  return typeof video.videoId === 'string' && video.videoId.length > 0 &&
    typeof video.title === 'string' && video.title.length > 0 &&
    typeof video.publishedAt === 'string' && Number.isFinite(Date.parse(video.publishedAt)) &&
    typeof video.url === 'string' && typeof video.thumbnail === 'string'
}

function toVideos(videos: CatalogVideo[]): Video[] {
  return videos.map((video) => ({
    id: video.videoId,
    title: video.title,
    publishedAt: video.publishedAt,
    instrumento: instruments.get(video.videoId) ?? '',
    url: video.url,
    thumbnail: video.thumbnail,
  })).sort((first, second) => Date.parse(second.publishedAt) - Date.parse(first.publishedAt))
}

export const youtubeService = {
  async load(signal?: AbortSignal): Promise<Video[]> {
    const response = await fetch('/api/youtube', { signal })
    if (!response.ok) throw new Error(`Falha ao carregar vídeos: HTTP ${response.status}`)
    const data: unknown = await response.json()
    if (!Array.isArray(data) || !data.every(isCatalogVideo)) {
      throw new Error('Resposta inválida ao carregar vídeos.')
    }
    return toVideos(data)
  },
  savedVideos(): Video[] {
    return toVideos(catalog)
  },
}
