// Holds the active drag overlay info so tests can read it.
// In real apps this would be a Zustand store or context, here a small singleton.

let active = null

export const setActive = (a) => {
  active = a
}

export const getActive = () => active

export const clearActive = () => {
  active = null
}
