import { useState, useEffect, useRef } from 'react'
import { NavLink, Link, useLocation } from 'react-router-dom'
import { RiSearchLine, RiQuestionLine, RiArrowRightUpLine } from 'react-icons/ri'
import { catalog, requestLink } from '../content/site'
import { useLang, languages } from '../i18n'
import SearchDialog from './SearchDialog'
import { useAuthModal } from '../auth'
import './Navbar.css'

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
  return pathname === '/' && top
}

// The logo, Log in, and one menu button: four dots that fold into a cross when the
// full-screen menu opens.
export default function Navbar() {
  const { t, lang, setLang } = useLang()
  const [open, setOpen] = useState(false)
  const [searching, setSearching] = useState(false)
  const overlay = useOverlay() && !open
  const auth = useAuthModal()
  const button = useRef(null)
  const other = languages.find(l => l.id !== lang)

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
    document.body.style.overflow = 'hidden'
    document.addEventListener('keydown', onKey)
    return () => { document.body.style.overflow = ''; document.removeEventListener('keydown', onKey) }
  }, [open])

  const close = () => setOpen(false)
  const links = [
    ['/', t.nav.home],
    [requestLink(), t.nav.find],
    ['/plans', t.nav.plans],
    ['/about', t.nav.about],
    [requestLink({ role: 'tutor' }), t.nav.teach],
  ]

  return (
    <header className={`nav ${overlay ? 'nav--overlay' : ''} ${open ? 'is-open' : ''}`}>
      <div className="container nav__inner">
        <Link to="/" className="nav__brand" aria-label="Tutorista" onClick={close}>
          <img className="nav__logo nav__logo--dark" src="/brand/logo.webp" alt="" width="271" height="182" />
          <img className="nav__logo nav__logo--light" src="/brand/logo-light.webp" alt="" width="271" height="182" />
        </Link>
        <div className="nav__actions">
          <button type="button" className="btn nav__login" onClick={() => { close(); auth.open('login') }}>{t.nav.login}</button>
          <button ref={button} type="button" className="nav__menu" aria-expanded={open} aria-controls="site-menu"
            aria-label={open ? t.nav.closeMenu : t.nav.openMenu} onClick={() => setOpen(o => !o)}>
            <span className="nav__dots" aria-hidden="true"><i /><i /><i /><i /></span>
          </button>
        </div>
      </div>

      <div className="menu" id="site-menu" inert={!open} onClick={(e) => e.target.closest('a') && close()}>
        <div className="container menu__inner">
          <div className="menu__side">
            <p className="menu__label">{t.nav.subjects}</p>
            <ul className="menu__levels">
              {catalog.map(c => (
                <li key={c.id}><Link to={requestLink({ level: c.id })}>{t.levels[c.id].label}</Link></li>
              ))}
            </ul>
            <div className="menu__tools">
              <button type="button" onClick={() => { close(); setSearching(true) }}><RiSearchLine aria-hidden="true" /> {t.nav.search}</button>
              <Link to="/plans#faq"><RiQuestionLine aria-hidden="true" /> {t.nav.help}</Link>
              <button type="button" lang={other.htmlLang} onClick={() => setLang(other.id)}>{other.name}</button>
            </div>
          </div>
          <nav aria-label={t.nav.main}>
            <ul className="menu__links">
              {links.map(([to, label], i) => (
                <li key={label} style={{ '--i': i }}>
                  <NavLink to={to} end>{label}<RiArrowRightUpLine aria-hidden="true" /></NavLink>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>

      {searching && <SearchDialog onClose={() => setSearching(false)} />}
    </header>
  )
}
