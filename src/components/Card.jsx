import { useSortable } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'

export default function Card({ card }) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id: card.id })

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.4 : 1
  }

  return (
    <div
      ref={setNodeRef}
      style={style}
      data-testid={'card-' + card.id}
      data-card-id={card.id}
      data-rank={card.rank}
      data-column-id={card.columnId}
      className="card"
      {...attributes}
      {...listeners}
    >
      <div className="card-title">{card.title}</div>
      <div className="card-rank">rank {card.rank}</div>
    </div>
  )
}
