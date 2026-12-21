import { useState, useEffect, useRef } from 'react'
import { NavLink, Link, useLocation } from 'react-router-dom'
import {
  RiMenuLine, RiCloseLine, RiArrowDownSLine, RiArrowRightSLine, RiSearchLine,
  RiBookOpenLine, RiGraduationCapLine, RiTrophyLine, RiTranslate2,
  RiUserSearchLine, RiPriceTag3Line, RiQuestionLine, RiUserStarLine,
} from 'react-icons/ri'
import { catalog, requestLink, subjectName } from '../content/site'
import { useLang, languages } from '../i18n'
import SearchDialog from './SearchDialog'
import { useAuthModal } from '../auth'
import './Navbar.css'

// One compact toggle: shows the language you would switch to.
function LangSwitch({ className = '' }) {
  const { lang, setLang, t } = useLang()
  const other = languages.find(l => l.id !== lang)
  return (
    <button type="button" className={`lang ${className}`} lang={other.htmlLang} onClick={() => setLang(other.id)}
      aria-label={`${t.nav.language}: ${other.name}`} title={other.name}>
      {other.label}
    </button>
  )
}

const levelIcons = { cambridge: RiBookOpenLine, board: RiGraduationCapLine, entry: RiTrophyLine, language: RiTranslate2 }

// Sphere-style panel: level cards on the left (hover or focus one to see its subjects
// underneath), shortcuts on the right. Opens on click or hover; Esc and outside clicks close it.
function SubjectsMenu() {
  const { t, lang } = useLang()
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState(catalog[0].id)
  const ref = useRef(null)
  const timer = useRef(null)

  useEffect(() => {
    if (!open) return
    const onKey = (e) => { if (e.key === 'Escape') { setOpen(false); ref.current?.querySelector('button')?.focus() } }
    const onClick = (e) => { if (!ref.current?.contains(e.target)) setOpen(false) }
    document.addEventListener('keydown', onKey)
    document.addEventListener('pointerdown', onClick)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('pointerdown', onClick)
    }
  }, [open])

  const hover = (next) => (e) => {
    if (e.pointerType !== 'mouse') return
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setOpen(next), next ? 80 : 180)
  }

  const group = catalog.find(c => c.id === active)
  const q = t.nav.quick
  const shortcuts = [
    { to: '/contact', icon: RiUserSearchLine, label: q.request, desc: q.requestDesc },
    { to: '/plans', icon: RiPriceTag3Line, label: q.plans, desc: q.plansDesc },
    { to: '/services#faq', icon: RiQuestionLine, label: q.faq, desc: q.faqDesc },
    { to: requestLink({ role: 'tutor' }), icon: RiUserStarLine, label: q.teach, desc: q.teachDesc },
  ]

  return (
    <div className="mega" ref={ref} onPointerEnter={hover(true)} onPointerLeave={hover(false)}>
      <button className="nav__link mega__trigger" aria-expanded={open} aria-controls="mega-panel" onClick={() => setOpen(o => !o)}>
        {t.nav.subjects} <RiArrowDownSLine aria-hidden="true" />
      </button>
      {open && (
        <div className="mega__panel" id="mega-panel" onClick={(e) => e.target.closest('a') && setOpen(false)}>
          <div className="mega__main">
            <p className="mega__heading">{t.nav.levelsTitle}</p>
            <ul className="mega__levels">
              {catalog.map(c => {
                const Icon = levelIcons[c.id]
                return (
                  <li key={c.id}>
                    <button
                      type="button"
                      className={`mega__level ${c.id === active ? 'is-active' : ''}`}
                      aria-pressed={c.id === active}
                      onPointerEnter={() => setActive(c.id)}
                      onFocus={() => setActive(c.id)}
                      onClick={() => setActive(c.id)}
                    >
                      <span className="mega__icon" aria-hidden="true"><Icon /></span>
                      <strong>{t.levels[c.id].label}</strong>
                      <small>{t.levels[c.id].blurb}</small>
                      <small className="mega__count">{t.nav.subjectCount.replace('{n}', c.subjects.length)}</small>
                    </button>
                  </li>
                )
              })}
            </ul>
            <ul className="mega__subjects" key={group.id} aria-label={t.levels[group.id].label}>
              {group.subjects.map(s => (
                <li key={s}><Link to={requestLink({ level: group.id, subject: s })}>{subjectName(s, lang)}</Link></li>
              ))}
              <li><Link to="/services#subjects" className="mega__all">{t.nav.seeAll} <RiArrowRightSLine aria-hidden="true" /></Link></li>
            </ul>
          </div>
          <div className="mega__side">
            <p className="mega__heading">{t.nav.shortcuts}</p>
            <ul>
              {shortcuts.map(item => {
                const Icon = item.icon
                return (
                  <li key={item.label}>
                    <Link to={item.to} className="mega__shortcut">
                      <Icon aria-hidden="true" />
                      <span><strong>{item.label}</strong><small>{item.desc}</small></span>
                    </Link>
                  </li>
                )
              })}
            </ul>
          </div>
        </div>
      )}
    </div>
  )
}

// On the homepage the header sits over the hero video and fills in once you scroll.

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

export default function Navbar() {
  const { t, lang } = useLang()
  const [open, setOpen] = useState(false)
  const [searching, setSearching] = useState(false)
  const overlay = useOverlay() && !open
  const auth = useAuthModal()
  const header = useRef(null)

  // the drawer opens from wherever the nav ends
  const toggleMenu = () => {
    header.current?.style.setProperty('--drawer-top', `${header.current.getBoundingClientRect().bottom}px`)
    setOpen(o => !o)
  }

  useEffect(() => {
    const onKey = (e) => {
      const typing = /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement?.tagName)
      if ((e.key === '/' && !typing) || (e.key.toLowerCase() === 'k' && (e.ctrlKey || e.metaKey))) {
        e.preventDefault()
        setOpen(false)
        setSearching(true)
      }
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false) }
    document.body.style.overflow = 'hidden'
    document.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  const openSearch = () => { setOpen(false); setSearching(true) }

  return (
    <header ref={header} className={`nav ${overlay ? 'nav--overlay' : ''}`}>
      <div className="container nav__inner">
        <Link to="/" className="nav__brand" aria-label="Tutorista" onClick={() => setOpen(false)}>
          <img className="nav__logo nav__logo--dark" src="/brand/logo.webp" alt="" width="271" height="182" />
          <img className="nav__logo nav__logo--light" src="/brand/logo-light.webp" alt="" width="271" height="182" />
        </Link>

        <nav className="nav__desktop" aria-label={t.nav.main}>
          <SubjectsMenu />
          <NavLink to="/services" className="nav__link">{t.nav.how}</NavLink>
          <NavLink to="/plans" className="nav__link">{t.nav.plans}</NavLink>
          <NavLink to="/about" className="nav__link">{t.nav.about}</NavLink>
        </nav>

        <div className="nav__actions">
          <button type="button" className="nav__search" onClick={openSearch} aria-label={t.nav.searchLabel}>
            <RiSearchLine aria-hidden="true" />
          </button>
          <LangSwitch className="nav__lang" />
          <button type="button" className="nav__link nav__teach" onClick={() => auth.open('login')}>{t.nav.login}</button>
          <Link to="/contact" className="btn btn--primary nav__cta">{t.nav.find}</Link>
          <button
            className="nav__burger"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? t.nav.closeMenu : t.nav.openMenu}
            onClick={toggleMenu}
          >
            {open ? <RiCloseLine size={26} /> : <RiMenuLine size={26} />}
          </button>
        </div>
      </div>

      {open && (
        <div className="nav__mobile" id="mobile-menu">
          <nav className="nav__mobile-main" aria-label={t.nav.main} onClick={(e) => e.target.closest('a') && setOpen(false)}>
            <ul className="nav__mobile-links">
              <li style={{ '--i': 0 }}><Link to="/contact">{t.nav.find}</Link></li>
              <li style={{ '--i': 1 }}><NavLink to="/services">{t.nav.how}</NavLink></li>
              <li style={{ '--i': 2 }}><NavLink to="/plans">{t.nav.plans}</NavLink></li>
              <li style={{ '--i': 3 }}><NavLink to="/about">{t.nav.about}</NavLink></li>
              <li style={{ '--i': 4 }}><Link to={requestLink({ role: 'tutor' })}>{t.nav.teach}</Link></li>
            </ul>
            <p className="nav__mobile-label">{t.nav.subjects}</p>
            {catalog.map(c => (
              <details key={c.id} className="nav__mobile-group">
                <summary>{t.levels[c.id].label}</summary>
                <ul>
                  {c.subjects.map(s => (
                    <li key={s}><Link to={requestLink({ level: c.id, subject: s })}>{subjectName(s, lang)}</Link></li>
                  ))}
                </ul>
              </details>
            ))}
            <div className="nav__mobile-tools">
              <button type="button" className="nav__mobile-search" onClick={openSearch}>
                <RiSearchLine aria-hidden="true" /> {t.nav.search}
              </button>
              <LangSwitch className="nav__mobile-lang" />
            </div>
            <div className="nav__mobile-cta">
              <button type="button" className="btn btn--ghost" onClick={() => { setOpen(false); auth.open('login') }}>{t.nav.login}</button>
              <button type="button" className="btn btn--primary" onClick={() => { setOpen(false); auth.open('signup') }}>{t.nav.signup}</button>
            </div>
          </nav>
          <figure className="nav__mobile-photo" aria-hidden="true">
            <img src="/img/pk-class-wide-s.webp" alt="" width="480" height="320" />
          </figure>
        </div>
      )}

      {searching && <SearchDialog onClose={() => setSearching(false)} />}
    </header>
  )
}
