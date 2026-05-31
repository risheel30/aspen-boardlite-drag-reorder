import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable'
import { useDroppable } from '@dnd-kit/core'
import Card from './Card'
import { useAddCardMutation } from '../board/useAddCardMutation'

export default function Column({ column, cards }) {
  const cardIds = cards.map(c => c.id)
  const { setNodeRef } = useDroppable({ id: 'col-drop-' + column.id, data: { columnId: column.id } })
  const addCard = useAddCardMutation()

  const onAdd = () => {
    addCard.mutate({ columnId: column.id, title: 'New card in ' + column.title })
  }

  return (
    <section data-testid={'column-' + column.id} data-column-id={column.id} className="column">
      <header className="column-header">
        <h2 className="column-title">{column.title}</h2>
        <span data-testid={'column-count-' + column.id} className="column-count">{cards.length}</span>
      </header>
      <SortableContext id={column.id} items={cardIds} strategy={verticalListSortingStrategy}>
        <div ref={setNodeRef} data-testid={'column-body-' + column.id} className="column-body">
          {cards.map((c) => (
            <Card key={c.id} card={c} />
          ))}
        </div>
      </SortableContext>
      <button
        type="button"
        data-testid={'add-card-' + column.id}
        onClick={onAdd}
        className="add-card"
      >
        Add card
      </button>
    </section>
  )
}
