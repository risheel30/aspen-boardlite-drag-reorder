import { COLUMNS, CARDS } from '../data/seed'
import { cmp } from '../board/rank'

let nextId = 100

const clone = (v) => JSON.parse(JSON.stringify(v))

export const createStore = () => {
  const state = {
    columns: clone(COLUMNS),
    cards: clone(CARDS)
  }

  const listBoard = () => {
    const sorted = state.cards.slice().sort((a, b) => {
      if (a.columnId !== b.columnId) return cmp(a.columnId, b.columnId)
      const r = cmp(a.rank, b.rank)
      if (r !== 0) return r
      return cmp(a.id, b.id)
    })
    return {
      columns: clone(state.columns),
      cards: clone(sorted)
    }
  }

  const findCard = (id) => state.cards.find(c => c.id === id) || null

  const patchCard = (id, body) => {
    const card = findCard(id)
    if (!card) return { ok: false, status: 404, body: { error: 'not found' } }
    if (typeof body.rank === 'string') card.rank = body.rank
    if (typeof body.columnId === 'string') card.columnId = body.columnId
    if (typeof body.title === 'string') card.title = body.title
    return { ok: true, status: 200, body: clone(card) }
  }

  const addCard = (columnId, title, rank) => {
    nextId += 1
    const card = {
      id: 'card-' + nextId,
      columnId,
      title: title || 'New card',
      rank: rank || 'n'
    }
    state.cards.push(card)
    return clone(card)
  }

  const resetTo = (cards, columns) => {
    state.cards = clone(cards || CARDS)
    state.columns = clone(columns || COLUMNS)
  }

  return { listBoard, findCard, patchCard, addCard, resetTo, _raw: state }
}

export const store = createStore()
