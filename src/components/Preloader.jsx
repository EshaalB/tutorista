import { useEffect, useState } from 'react'
import { useLang } from '../i18n'
import './Preloader.css'

// After Pheratech: a dark screen where the name and a short line unscramble, a counter
// runs 000 to 100 in the corner, then the screen lifts away and the hero photo wipes in.
// First visit in a session only; skipped under reduced motion or Lite mode.
const KEY = 'tutorista-intro-seen'
const NAME = 'Tutorista'
const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ#/<>'

function shouldShow() {
  try {
    if (sessionStorage.getItem(KEY)) return false
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false
    if (document.documentElement.dataset.motion === 'off') return false
  } catch { return false }
  return true
}

const scramble = (text, p) => [...text].map((ch, i) => (ch === ' ' || i / text.length < p ? ch : GLYPHS[Math.floor(Math.random() * GLYPHS.length)])).join('')

export default function Preloader() {
  const { t } = useLang()
  const line = t.footer.headline.join(' ')
  const [stage, setStage] = useState(() => (shouldShow() ? 'hold' : 'done'))
  const [p, setP] = useState(0)

  useEffect(() => {
    if (stage !== 'hold') return
    try { sessionStorage.setItem(KEY, '1') } catch { /* storage blocked */ }
    document.documentElement.dataset.intro = 'on'
    const start = performance.now()
    let raf
    const tick = (now) => {
      const k = Math.min(1, (now - start) / 1400)
      setP(k)
      if (k < 1) raf = requestAnimationFrame(tick)
      else {
        setStage('open')
        document.documentElement.dataset.intro = 'reveal'
        setTimeout(() => setStage('done'), 700)
        setTimeout(() => { delete document.documentElement.dataset.intro }, 1800)
      }
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  if (stage === 'done') return null
  const eased = 1 - Math.pow(1 - p, 3)
  return (
    <div className={`preloader preloader--${stage}`} aria-hidden="true">
      <div className="preloader__head">
        <span className="preloader__line">{scramble(line, eased * 1.4)}</span>
        <span className="preloader__word">{scramble(NAME, eased * 1.25)}</span>
      </div>
      <span className="preloader__count">{String(Math.round(eased * 100)).padStart(3, '0')}</span>
    </div>
  )
}
