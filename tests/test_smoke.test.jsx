import { render, screen, waitFor } from '@testing-library/react'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import App, { buildQueryClient } from '../src/App'
import { server } from '../src/server/testServer'
import { setHandlerDelay } from '../src/server/handlers'
import { store } from '../src/server/store'

beforeAll(() => server.listen({ onUnhandledRequest: 'error' }))
afterEach(() => {
  server.resetHandlers()
  store.resetTo()
  setHandlerDelay(0)
})
afterAll(() => server.close())

const renderApp = () => {
  const client = buildQueryClient()
  return {
    client,
    ...render(<App client={client} />)
  }
}

describe('initial render', () => {
  test('app shell renders', async () => {
    renderApp()
    expect(screen.getByTestId('app-shell')).toBeInTheDocument()
    expect(screen.getByTestId('app-header')).toHaveTextContent('boardlite')
  })

  test('board loads and shows three columns', async () => {
    renderApp()
    await waitFor(() => {
      expect(screen.getByTestId('column-col-todo')).toBeInTheDocument()
    })
    expect(screen.getByTestId('column-col-doing')).toBeInTheDocument()
    expect(screen.getByTestId('column-col-done')).toBeInTheDocument()
  })

  test('seed cards render in their columns', async () => {
    renderApp()
    await waitFor(() => {
      expect(screen.getByTestId('card-card-1')).toBeInTheDocument()
    })
    expect(screen.getByTestId('card-card-2')).toBeInTheDocument()
    expect(screen.getByTestId('card-card-3')).toBeInTheDocument()
    expect(screen.getByTestId('card-card-4')).toBeInTheDocument()
    expect(screen.getByTestId('card-card-5')).toBeInTheDocument()
  })

  test('column count matches the number of seeded cards', async () => {
    renderApp()
    await waitFor(() => {
      expect(screen.getByTestId('column-count-col-todo')).toHaveTextContent('3')
    })
    expect(screen.getByTestId('column-count-col-doing')).toHaveTextContent('2')
    expect(screen.getByTestId('column-count-col-done')).toHaveTextContent('3')
  })

  test('card data attributes hold the rank and column', async () => {
    renderApp()
    await waitFor(() => {
      const card1 = screen.getByTestId('card-card-1')
      expect(card1).toHaveAttribute('data-column-id', 'col-todo')
      expect(card1).toHaveAttribute('data-rank', 'a')
    })
  })

  test('add card buttons render on every column', async () => {
    renderApp()
    await waitFor(() => {
      expect(screen.getByTestId('add-card-col-todo')).toBeInTheDocument()
    })
    expect(screen.getByTestId('add-card-col-doing')).toBeInTheDocument()
    expect(screen.getByTestId('add-card-col-done')).toBeInTheDocument()
  })
})
