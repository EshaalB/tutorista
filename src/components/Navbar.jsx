import { useState, useEffect, useRef } from 'react'
import { NavLink, Link, useLocation } from 'react-router-dom'
import { useLang } from '../i18n'
import SearchDialog from './SearchDialog'
import { useAuthModal } from '../auth'
import { requestLink } from '../content/site'
import './Navbar.css'
import AccessibilityPanel from './AccessibilityPanel'

// Over the homepage photo the bar is see-through with white text, until you scroll.
function useOverlay() {
  const { pathname } = useLocation()
  const [top, setTop] = useState(true)
  useEffect(() => {
    const onScroll = () => setTop(window.scrollY < 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  // pages without a photo hero keep the solid nav
  return top && !['/privacy', '/terms', '/contact', '/faq', '/plans', '/subjects'].includes(pathname)
}

// The logo, the main pages in a row on wide screens, and one menu button: four dots that
// fold into a cross when the menu opens. Find a tutor joins the bar once the page scrolls
// past the hero, which has its own.
export default function Navbar() {
  const { t } = useLang()
  const [open, setOpen] = useState(false)
  const [searching, setSearching] = useState(false)
  const overlay = useOverlay()
  const auth = useAuthModal()
  const { pathname } = useLocation()
  const button = useRef(null)
  const panel = useRef(null)

  useEffect(() => {
    const onKey = (e) => {
      const typing = /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement?.tagName)
      if ((e.key === '/' && !typing) || (e.key.toLowerCase() === 'k' && (e.ctrlKey || e.metaKey))) {
        e.preventDefault(); setOpen(false); setSearching(true)
      }
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e) => { if (e.key === 'Escape') { setOpen(false); button.current?.focus() } }
    document.addEventListener('keydown', onKey)
    return () => { document.removeEventListener('keydown', onKey); }
  }, [open])

  const close = () => setOpen(false)
  const links = [
    ['/', t.nav.home],
    ['/subjects', t.nav.subjects],
    ['/tutors', t.nav.tutors],
    ['/plans', t.nav.plans],
    ['/faq', t.nav.faq],
    ['/about', t.nav.about],
    ['/contact', t.nav.contact],
  ]

  return (
    <header className={`nav ${overlay ? 'nav--overlay' : ''} ${open ? 'is-open' : ''}`}>
      <div className="container nav__inner">
        <Link to="/" className="nav__brand" aria-label="Tutorista" onClick={close}>
          <span className="nav__word" dir="ltr">Tutorista</span>
        </Link>
        <nav className="nav__row" aria-label={t.nav.main} inert={open}>
          <ul>
            {links.filter(([to]) => !['/', '/contact'].includes(to)).map(([to, label]) => (
              <li key={to}><NavLink to={to} end>{label}</NavLink></li>
            ))}
          </ul>
        </nav>
        <div className="nav__actions">
          {!overlay && pathname !== '/contact' && !open && <Link to={requestLink()} className="btn btn--primary nav__cta">{t.nav.find}</Link>}
          <AccessibilityPanel />
          <button ref={button} type="button" className="nav__menu" aria-expanded={open} aria-controls="site-menu"
            aria-label={open ? t.nav.closeMenu : t.nav.openMenu} onClick={() => setOpen(o => !o)}>
            <span className="nav__dots" aria-hidden="true"><i /><i /><i /><i /></span>
          </button>
        </div>
      </div>

      <div className="menu" id="site-menu" inert={!open} onClick={(e) => { if (e.target.closest('a') || !e.target.closest('.menu__inner')) close() }}>
        <div className="container menu__inner" ref={panel}>
          <nav aria-label={t.nav.menu}>
            <ul className="menu__links">
              {links.map(([to, label], i) => (
                <li key={label} style={{ '--i': i }}><NavLink to={to} end>{label}</NavLink></li>
              ))}
            </ul>
          </nav>
          <div className="menu__tools menu__account" style={{ '--i': links.length }}>
            <button type="button" className="menu__login" onClick={() => { close(); auth.open('login') }}>{t.nav.login}</button>
            <button type="button" onClick={() => { close(); auth.open('signup') }}>{t.nav.signup}</button>
          </div>
        </div>
      </div>

      {searching && <SearchDialog onClose={() => setSearching(false)} />}
    </header>
  )
}
