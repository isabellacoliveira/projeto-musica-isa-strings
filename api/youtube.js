const PLAYLIST_ID = 'UU8DrjhEmrB2gNfX75FEnmBw'

export default async function handler(request, response) {
  if (request.method !== 'GET') {
    response.setHeader('Allow', 'GET')
    return response.status(405).json({ error: 'Método não permitido.' })
  }

  const apiKey = process.env.YOUTUBE_API_KEY
  if (!apiKey) {
    console.error('YOUTUBE_API_KEY não está configurada.')
    return response.status(503).json({ error: 'Serviço de vídeos não configurado.' })
  }

  try {
    const videos = []
    const seenTokens = new Set()
    let pageToken

    do {
      const params = new URLSearchParams({
        part: 'snippet,contentDetails',
        playlistId: PLAYLIST_ID,
        maxResults: '50',
        key: apiKey,
      })
      if (pageToken) params.set('pageToken', pageToken)

      const result = await fetch(`https://www.googleapis.com/youtube/v3/playlistItems?${params}`, {
        signal: AbortSignal.timeout(10000),
      })
      if (!result.ok) {
        console.error(`YouTube respondeu com HTTP ${result.status}.`)
        return response.status(502).json({ error: 'Não foi possível consultar o YouTube.' })
      }

      const data = await result.json()
      if (!Array.isArray(data.items)) {
        throw new Error('Resposta do YouTube sem lista de vídeos.')
      }

      for (const item of data.items) {
        const id = item.contentDetails?.videoId
        const title = item.snippet?.title
        const publishedAt = item.contentDetails?.videoPublishedAt || item.snippet?.publishedAt
        if (typeof id !== 'string' || !id || typeof title !== 'string' || !title ||
            typeof publishedAt !== 'string' || !Number.isFinite(Date.parse(publishedAt))) {
          continue
        }

        const thumbnails = item.snippet?.thumbnails
        videos.push({
          videoId: id,
          title,
          publishedAt,
          url: `https://www.youtube.com/watch?v=${encodeURIComponent(id)}`,
          thumbnail: thumbnails?.high?.url || thumbnails?.medium?.url ||
            thumbnails?.default?.url || `https://i.ytimg.com/vi/${encodeURIComponent(id)}/hqdefault.jpg`,
        })
      }

      pageToken = data.nextPageToken
      if (pageToken && (typeof pageToken !== 'string' || seenTokens.has(pageToken))) {
        throw new Error('Token de paginação inválido na resposta do YouTube.')
      }
      if (pageToken) seenTokens.add(pageToken)
    } while (pageToken)

    response.setHeader('Cache-Control', 'public, s-maxage=300, stale-while-revalidate=300')
    return response.status(200).json(videos)
  } catch (error) {
    console.error('Erro ao consultar os vídeos do YouTube:', error instanceof Error ? error.name : 'erro desconhecido')
    return response.status(502).json({ error: 'Não foi possível consultar o YouTube.' })
  }
}
