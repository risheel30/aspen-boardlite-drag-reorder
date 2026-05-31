import { useQuery } from '@tanstack/react-query'
import { fetchBoard } from './boardClient'

export const BOARD_KEY = ['board', 'main']

export const useBoardQuery = () => {
  return useQuery({
    queryKey: BOARD_KEY,
    queryFn: fetchBoard,
    staleTime: 0
  })
}
