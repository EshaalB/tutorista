import { useEffect } from 'react'
import Lenis from 'lenis'
import { useMotionAllowed } from '../a11y'

// Lenis smooth scrolling, only when motion is allowed; native scroll otherwise.
export default function SmoothScroll() {
  const allowed = useMotionAllowed()

  useEffect(() => {
    if (!allowed) return
    const lenis = new Lenis({ lerp: 0.12 })
    let frame = requestAnimationFrame(function tick(time) {
      lenis.raf(time)
      frame = requestAnimationFrame(tick)
    })
    return () => {
      cancelAnimationFrame(frame)
      lenis.destroy()
    }
  }, [allowed])

  return null
}
