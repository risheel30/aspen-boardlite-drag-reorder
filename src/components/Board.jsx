import { useState } from 'react'
import {
  DndContext,
  DragOverlay,
  closestCenter,
  PointerSensor,
  useSensor,
  useSensors
} from '@dnd-kit/core'
import { arrayMove } from '@dnd-kit/sortable'
import Column from './Column'
import { useBoardQuery } from '../board/useBoardQuery'
import { useReorderCardMutation } from '../board/useReorderCardMutation'
import { midpoint, prevOf, nextOf } from '../board/rank'
import { setActive, clearActive, getActive } from '../board/dragState'

const groupByColumn = (board) => {
  const grouped = {}
  for (const col of board.columns) grouped[col.id] = []
  for (const card of board.cards) {
    if (!grouped[card.columnId]) grouped[card.columnId] = []
    grouped[card.columnId].push(card)
  }
  return grouped
}

const rankBetween = (cards, index) => {
  const lo = index > 0 ? cards[index - 1]?.rank : ''
  const hi = index < cards.length ? cards[index]?.rank : ''
  if (!lo) return prevOf(hi || 'n')
  if (!hi) return nextOf(lo)
  return midpoint(lo, hi)
}

export default function Board() {
  const board = useBoardQuery()
  const reorder = useReorderCardMutation()
  const [activeCard, setActiveCard] = useState(null)
  const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 4 } }))

  if (board.isLoading) return <div data-testid="board-loading">Loading...</div>
  if (board.isError) return <div data-testid="board-error">Something went wrong.</div>
  if (!board.data) return null

  const grouped = groupByColumn(board.data)
  const cardLookup = Object.fromEntries(board.data.cards.map(c => [c.id, c]))

  const onDragStart = (event) => {
    const id = event.active.id
    const card = cardLookup[id]
    if (!card) return
    setActiveCard(card)
    setActive({ cardId: card.id, sourceColumnId: card.columnId, startedAt: Date.now() })
  }

  const onDragOver = (event) => {
    const { active, over } = event
    if (!over) return
    const activeColumn = cardLookup[active.id]?.columnId
    const overData = over.data?.current
    const overColumn = cardLookup[over.id]?.columnId || overData?.columnId
    if (!activeColumn || !overColumn) return
    if (activeColumn === overColumn) return

    const sourceCards = grouped[activeColumn] || []
    const targetCards = grouped[overColumn] || []
    const overIndex = targetCards.findIndex(c => c.id === over.id)
    const insertAt = overIndex >= 0 ? overIndex : targetCards.length

    const fromCard = cardLookup[active.id]
    if (!fromCard) return
    const nextRank = rankBetween(targetCards, insertAt)
    reorder.mutate({ cardId: fromCard.id, rank: nextRank, columnId: activeColumn })
  }

  const onDragEnd = (event) => {
    const { active, over } = event
    setActiveCard(null)
    clearActive()
    if (!over) return
    const activeColumn = cardLookup[active.id]?.columnId
    const overColumn = cardLookup[over.id]?.columnId || over.data?.current?.columnId
    if (!activeColumn || !overColumn) return
    if (activeColumn !== overColumn) return

    const cards = grouped[activeColumn] || []
    const oldIndex = cards.findIndex(c => c.id === active.id)
    const newIndex = cards.findIndex(c => c.id === over.id)
    if (oldIndex === -1 || newIndex === -1 || oldIndex === newIndex) return

    const moved = arrayMove(cards, oldIndex, newIndex)
    const insertAt = moved.findIndex(c => c.id === active.id)
    const sansActive = moved.filter(c => c.id !== active.id)
    const nextRank = rankBetween(sansActive, insertAt)

    reorder.mutate({ cardId: active.id, rank: nextRank, columnId: activeColumn })
  }

  return (
    <div data-testid="board" className="board">
      <DndContext
        sensors={sensors}
        collisionDetection={closestCenter}
        onDragStart={onDragStart}
        onDragOver={onDragOver}
        onDragEnd={onDragEnd}
      >
        {board.data.columns.map((col) => (
          <Column key={col.id} column={col} cards={grouped[col.id] || []} />
        ))}
        <DragOverlay>
          {activeCard ? (
            <div
              data-testid="drag-overlay"
              data-card-id={activeCard.id}
              className="drag-overlay"
            >
              {activeCard.title}
            </div>
          ) : null}
        </DragOverlay>
      </DndContext>
    </div>
  )
}
