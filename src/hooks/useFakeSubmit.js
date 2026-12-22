import { useCallback, useEffect, useRef, useState } from 'react'

// Concept build: nothing is sent anywhere yet, so a submit shows a short pending
// state, then a done state, then hands over to `onDone`. Swap the timer for a real
// request when there is a backend.
export function useFakeSubmit(ms = 1100) {
  const [state, setState] = useState('idle')
  const timers = useRef([])
  useEffect(() => () => timers.current.forEach(clearTimeout), [])
  const run = useCallback((onDone) => {
    setState('busy')
    timers.current.push(setTimeout(() => setState('done'), ms))
    timers.current.push(setTimeout(() => { setState('idle'); onDone?.() }, ms + 650))
  }, [ms])
  return [state, run]
}
