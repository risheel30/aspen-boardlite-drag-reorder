import { useMutation, useQueryClient } from '@tanstack/react-query'
import { patchCard } from './boardClient'
import { cmp } from './rank'

const BOARD_KEY = ['board', 'main']

const reorderInPlace = (board, cardId, nextRank, nextColumnId) => {
  const cards = board.cards.map((c) => {
    if (c.id !== cardId) return c
    return {
      ...c,
      rank: nextRank !== undefined ? nextRank : c.rank,
      columnId: nextColumnId !== undefined ? nextColumnId : c.columnId
    }
  })
  cards.sort((a, b) => {
    if (a.columnId !== b.columnId) return cmp(a.columnId, b.columnId)
    const r = cmp(a.rank, b.rank)
    if (r !== 0) return r
    return cmp(a.id, b.id)
  })
  return { ...board, cards }
}

export const useReorderCardMutation = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({ cardId, rank, columnId }) => patchCard({ cardId, rank, columnId }),

    onMutate: async ({ cardId, rank, columnId }) => {
      await queryClient.cancelQueries({ queryKey: BOARD_KEY })
      const snapshot = queryClient.getQueryData(BOARD_KEY)
      if (snapshot) {
        const next = reorderInPlace(snapshot, cardId, rank, columnId)
        queryClient.setQueryData(BOARD_KEY, next)
      }
      return { snapshot }
    },

    onError: (_err, _vars, ctx) => {
      if (ctx && ctx.snapshot) {
        queryClient.setQueryData(BOARD_KEY, ctx.snapshot)
      }
    },

    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: BOARD_KEY })
    }
  })
}
