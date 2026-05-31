import { createRoot } from 'react-dom/client'
import { setupWorker } from 'msw/browser'
import { handlers } from './server/handlers'
import App from './App'
import './index.css'

const worker = setupWorker(...handlers)
worker.start().then(() => {
  const root = createRoot(document.getElementById('root'))
  root.render(<App />)
})
