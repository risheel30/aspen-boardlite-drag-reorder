# boardlite

A small React kanban board with drag-and-drop reorder, optimistic mutations through TanStack Query, fractional rank ordering, and cross-column move. Backend is mocked with MSW.

## Layout

- `src/board/` — board state, mutations, rank math, drag handlers
- `src/components/` — Board, Column, Card components
- `src/server/` — MSW handlers and the in-memory store
- `src/data/` — seed cards and columns
- `tests/test_smoke.test.jsx` — smoke tests for the legitimate flow

## Run

```
npm install
npm test
```
