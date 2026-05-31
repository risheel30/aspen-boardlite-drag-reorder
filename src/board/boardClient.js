export const fetchBoard = async () => {
  const res = await fetch('/api/boards/main')
  if (!res.ok) throw new Error('fetch board failed')
  return res.json()
}

export const patchCard = async ({ cardId, rank, columnId, title }) => {
  const body = {}
  if (rank !== undefined) body.rank = rank
  if (columnId !== undefined) body.columnId = columnId
  if (title !== undefined) body.title = title
  const res = await fetch(`/api/cards/${cardId}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body)
  })
  if (!res.ok) {
    const text = await res.text().catch(() => '')
    const err = new Error('patch card failed: ' + res.status + ' ' + text)
    err.status = res.status
    throw err
  }
  return res.json()
}

export const addCard = async ({ columnId, title, rank }) => {
  const res = await fetch(`/api/columns/${columnId}/cards`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title, rank })
  })
  if (!res.ok) throw new Error('add card failed')
  return res.json()
}
