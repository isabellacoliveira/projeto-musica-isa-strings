import assert from 'node:assert/strict'
import { afterEach, test, mock } from 'node:test'
import handler from '../api/youtube.js'

const originalApiKey = process.env.YOUTUBE_API_KEY

afterEach(() => {
  mock.restoreAll()
  if (originalApiKey === undefined) delete process.env.YOUTUBE_API_KEY
  else process.env.YOUTUBE_API_KEY = originalApiKey
})

function createResponse() {
  return {
    headers: {},
    setHeader(name, value) { this.headers[name] = value },
    status(code) { this.statusCode = code; return this },
    json(body) { this.body = body; return this },
  }
}

function item(id) {
  return {
    snippet: { title: `Vídeo ${id}`, publishedAt: '2025-01-01T00:00:00Z' },
    contentDetails: { videoId: id },
  }
}

test('busca todas as páginas e disponibiliza os resultados em cache', async () => {
  process.env.YOUTUBE_API_KEY = 'test-key'
  const calls = []
  mock.method(globalThis, 'fetch', async (url) => {
    calls.push(new URL(url))
    return {
      ok: true,
      json: async () => calls.length === 1
        ? { items: [item('first')], nextPageToken: 'next-page' }
        : { items: [item('second'), { snippet: {} }] },
    }
  })

  const response = createResponse()
  await handler({ method: 'GET' }, response)

  assert.equal(response.statusCode, 200)
  assert.equal(calls.length, 2)
  assert.equal(calls[0].searchParams.get('playlistId'), 'UU8DrjhEmrB2gNfX75FEnmBw')
  assert.equal(calls[1].searchParams.get('pageToken'), 'next-page')
  assert.deepEqual(response.body.map((video) => video.videoId), ['first', 'second'])
  assert.equal(response.body[0].thumbnail, 'https://i.ytimg.com/vi/first/hqdefault.jpg')
  assert.match(response.headers['Cache-Control'], /s-maxage=300/)
})

test('informa falha quando a chave não está configurada', async () => {
  delete process.env.YOUTUBE_API_KEY
  mock.method(console, 'error', () => {})
  const fetchMock = mock.method(globalThis, 'fetch', () => { throw new Error('não deveria consultar') })
  const response = createResponse()

  await handler({ method: 'GET' }, response)

  assert.equal(response.statusCode, 503)
  assert.equal(fetchMock.mock.callCount(), 0)
  assert.equal(response.headers['Cache-Control'], undefined)
})

test('não devolve resultados parciais se uma página falhar', async () => {
  process.env.YOUTUBE_API_KEY = 'test-key'
  mock.method(console, 'error', () => {})
  let calls = 0
  mock.method(globalThis, 'fetch', async () => {
    calls += 1
    return calls === 1
      ? { ok: true, json: async () => ({ items: [item('first')], nextPageToken: 'next' }) }
      : { ok: false, status: 403 }
  })
  const response = createResponse()

  await handler({ method: 'GET' }, response)

  assert.equal(response.statusCode, 502)
  assert.equal(response.body.error, 'Não foi possível consultar o YouTube.')
  assert.equal(response.headers['Cache-Control'], undefined)
})

test('impede repetição infinita de tokens de paginação', async () => {
  process.env.YOUTUBE_API_KEY = 'test-key'
  mock.method(console, 'error', () => {})
  const fetchMock = mock.method(globalThis, 'fetch', async () => ({
    ok: true,
    json: async () => ({ items: [], nextPageToken: 'repeated' }),
  }))
  const response = createResponse()

  await handler({ method: 'GET' }, response)

  assert.equal(response.statusCode, 502)
  assert.equal(fetchMock.mock.callCount(), 2)
})

test('rejeita outros métodos', async () => {
  const response = createResponse()
  await handler({ method: 'POST' }, response)
  assert.equal(response.statusCode, 405)
  assert.equal(response.headers.Allow, 'GET')
})
