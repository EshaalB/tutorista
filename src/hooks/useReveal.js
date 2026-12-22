import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { useMotionAllowed } from '../a11y'

// Anything marked data-reveal fades and rises once as it scrolls into view, on every
// page. With motion off (Lite mode or the OS setting) everything is simply shown.
export function useReveal() {
  const motionOk = useMotionAllowed()
  const { pathname } = useLocation()
  useEffect(() => {
    const els = [...document.querySelectorAll('[data-reveal]:not(.is-in)')]
    if (!motionOk) { els.forEach(el => el.classList.add('is-in')); return }
    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target) } })
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' })
    els.forEach(el => io.observe(el))
    return () => io.disconnect()
  }, [motionOk, pathname])
}
