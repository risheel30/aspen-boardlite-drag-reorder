import { useMutation, useQueryClient } from '@tanstack/react-query'
import { addCard } from './boardClient'
import { nextOf } from './rank'

const BOARD_KEY = ['board', 'main']

export const useAddCardMutation = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({ columnId, title }) => {
      const board = queryClient.getQueryData(BOARD_KEY)
      const inCol = (board?.cards || []).filter(c => c.columnId === columnId)
      const lastRank = inCol.length > 0 ? inCol[inCol.length - 1].rank : ''
      const rank = nextOf(lastRank)
      return addCard({ columnId, title, rank })
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: BOARD_KEY })
    }
  })
}
