import { http, HttpResponse, delay } from 'msw'
import { store } from './store'

let activeDelay = 0

export const setHandlerDelay = (ms) => {
  activeDelay = Number(ms) || 0
}

const wait = async () => {
  if (activeDelay > 0) {
    await delay(activeDelay)
  }
}

export const handlers = [
  http.get('/api/boards/main', async () => {
    await wait()
    return HttpResponse.json(store.listBoard())
  }),

  http.patch('/api/cards/:id', async ({ request, params }) => {
    await wait()
    const body = await request.json()
    const result = store.patchCard(params.id, body)
    if (!result.ok) {
      return HttpResponse.json(result.body, { status: result.status })
    }
    return HttpResponse.json(result.body)
  }),

  http.post('/api/columns/:columnId/cards', async ({ request, params }) => {
    await wait()
    const body = await request.json()
    const card = store.addCard(params.columnId, body.title, body.rank)
    return HttpResponse.json(card, { status: 201 })
  })
]
