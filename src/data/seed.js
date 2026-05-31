export const COLUMNS = [
  { id: 'col-todo', title: 'Todo' },
  { id: 'col-doing', title: 'In Progress' },
  { id: 'col-done', title: 'Done' }
]

export const CARDS = [
  { id: 'card-1', columnId: 'col-todo', title: 'Write spec for billing', rank: 'a' },
  { id: 'card-2', columnId: 'col-todo', title: 'Review pull request 42', rank: 'b' },
  { id: 'card-3', columnId: 'col-todo', title: 'Plan onsite agenda', rank: 'c' },
  { id: 'card-4', columnId: 'col-doing', title: 'Migrate auth service', rank: 'a' },
  { id: 'card-5', columnId: 'col-doing', title: 'Refactor cart hook', rank: 'b' },
  { id: 'card-6', columnId: 'col-done', title: 'Ship v0.3 release', rank: 'a' },
  { id: 'card-7', columnId: 'col-done', title: 'Triage Sentry alerts', rank: 'b' },
  { id: 'card-8', columnId: 'col-done', title: 'Close Q1 OKRs', rank: 'c' }
]
