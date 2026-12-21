import { useEffect, useState } from 'react'
import './Preloader.css'

// First visit in a session only. The name sits on a cobalt curtain, then the curtain
// splits and opens onto the page behind it. About 1.2s; skipped under reduced motion or Lite mode.
const KEY = 'tutorista-intro-seen'

function shouldShow() {
  try {
    if (sessionStorage.getItem(KEY)) return false
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false
    if (document.documentElement.dataset.motion === 'off') return false
  } catch { return false }
  return true
}

export default function Preloader() {
  const [stage, setStage] = useState(() => (shouldShow() ? 'hold' : 'done'))

  useEffect(() => {
    if (stage !== 'hold') return
    try { sessionStorage.setItem(KEY, '1') } catch { /* storage blocked */ }
    const open = setTimeout(() => setStage('open'), 700)
    const done = setTimeout(() => setStage('done'), 1250)
    return () => { clearTimeout(open); clearTimeout(done) }
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  if (stage === 'done') return null
  return (
    <div className={`preloader preloader--${stage}`} aria-hidden="true">
      <span className="preloader__half preloader__half--top" />
      <span className="preloader__half preloader__half--bottom" />
      <span className="preloader__word">Tutorista</span>
    </div>
  )
}
