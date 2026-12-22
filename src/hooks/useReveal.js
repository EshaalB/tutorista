import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { useMotionAllowed } from '../a11y'

// Anything marked data-reveal fades and rises once as it scrolls into view, on every
// page. With motion off (Lite mode or the OS setting) everything is simply shown.
// Pages load on demand, so it also picks up elements that arrive after the first run,
// and a fast flick that jumps past an element still reveals it.
export function useReveal() {
  const motionOk = useMotionAllowed()
  const { pathname } = useLocation()
  useEffect(() => {
    const pending = new Set()
    let io = null
    const show = (el) => { el.classList.add('is-in'); pending.delete(el); io?.unobserve(el) }
    if (motionOk) {
      io = new IntersectionObserver((entries) => {
        entries.forEach(e => { if (e.isIntersecting) show(e.target) })
      }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' })
    }

    const scan = () => {
      document.querySelectorAll('[data-reveal]:not(.is-in)').forEach(el => {
        if (pending.has(el)) return
        if (!io) { el.classList.add('is-in'); return }
        pending.add(el)
        io.observe(el)
      })
    }

    // anything whose top is already above the fold line has been reached or skipped
    let raf = 0
    const sweep = () => {
      raf = 0
      const line = window.innerHeight * 0.94
      pending.forEach(el => {
        if (!el.isConnected) pending.delete(el)
        else if (el.getBoundingClientRect().top < line) show(el)
      })
    }
    const onScroll = () => { if (!raf && pending.size) raf = requestAnimationFrame(sweep) }

    scan()
    const mo = new MutationObserver(scan)
    mo.observe(document.body, { childList: true, subtree: true })
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      mo.disconnect()
      io?.disconnect()
      window.removeEventListener('scroll', onScroll)
      cancelAnimationFrame(raf)
    }
  }, [motionOk, pathname])
}
