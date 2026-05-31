import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import Board from './components/Board'

export const buildQueryClient = () => new QueryClient({
  defaultOptions: {
    queries: { retry: false, refetchOnWindowFocus: false },
    mutations: { retry: false }
  }
})

export default function App({ client }) {
  const queryClient = client || buildQueryClient()
  return (
    <QueryClientProvider client={queryClient}>
      <div data-testid="app-shell" className="app-shell">
        <header data-testid="app-header" className="app-header">
          <h1 className="app-title">boardlite</h1>
        </header>
        <main className="app-main">
          <Board />
        </main>
      </div>
    </QueryClientProvider>
  )
}
