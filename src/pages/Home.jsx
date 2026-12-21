import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { RiArrowRightLine, RiPauseFill, RiPlayFill } from 'react-icons/ri'
import { useLang } from '../i18n'
import { useMotionAllowed } from '../a11y'
import LogoMarquee from '../components/LogoMarquee'
import DragScroller from '../components/DragScroller'
import Tabs from '../components/Tabs'
import { PhotoTile } from '../components/Motifs'
import { usePageMeta } from '../hooks/usePageMeta'
import './Home.css'

// forpeople-style hero: classroom footage behind one large line at a time. The lines sit
// on a sideways track, the next ones faded at the edges, and move along every few seconds.
// Rotation pauses on hover or focus, has its own pause button (WCAG 2.2.2), and never
// starts on its own with reduced motion or Lite mode.
function Hero({ h }) {
  const motionOk = useMotionAllowed()
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  const [held, setHeld] = useState(false)
  const n = h.lines.length
  const running = motionOk && !paused && !held

  useEffect(() => {
    if (!running) return
    const id = setInterval(() => setActive(a => (a + 1) % n), 4200)
    return () => clearInterval(id)
  }, [running, n])

  const videoRef = useRef(null)
  useEffect(() => {
    const v = videoRef.current
    if (!v) return
    if (motionOk && !paused) v.play().catch(() => {})
    else v.pause()
  }, [motionOk, paused])

  return (
    <section className="fhero" aria-labelledby="hero-title">
      <video
        ref={videoRef}
        className="fhero__video"
        muted
        loop
        playsInline
        preload="metadata"
        poster="/video/hero.webp"
        aria-label={h.videoAlt}
      >
        <source src="/video/hero-mobile.mp4" type="video/mp4" media="(max-width: 640px)" />
        <source src="/video/hero.mp4" type="video/mp4" />
      </video>
      <div className="fhero__shade" aria-hidden="true" />

      <div className="container fhero__inner">
        <h1 id="hero-title" className="fhero__title">
          <span className="fhero__dot" aria-hidden="true" />
          {h.titleA} <span className="fhero__gold">{h.titleB}</span>
        </h1>

        <div
          className="fhero__lines"
          role="group"
          aria-roledescription="carousel"
          aria-label={h.linesLabel}
          onPointerEnter={() => setHeld(true)}
          onPointerLeave={() => setHeld(false)}
          onFocus={() => setHeld(true)}
          onBlur={() => setHeld(false)}
        >
          {h.lines.map((line, i) => {
            let off = (i - active + n) % n
            if (off > n / 2) off -= n
            return (
              <p
                key={line}
                className={`fhero__line ${Math.abs(off) > 1 ? 'is-far' : ''}`}
                style={{ '--off': off }}
                aria-hidden={off !== 0}
              >
                {line}
              </p>
            )
          })}
        </div>

        <p className="fhero__lead">{h.lead}</p>
        <div className="fhero__actions">
          <Link to="/contact" className="btn btn--gold">{h.cta} <RiArrowRightLine aria-hidden="true" /></Link>
          <Link to="/services" className="btn fhero__ghost">{h.secondary}</Link>
        </div>

        <div className="fhero__controls">
          {h.lines.map((line, i) => (
            <button
              key={line}
              type="button"
              className={`fhero__pip ${i === active ? 'is-active' : ''}`}
              aria-label={h.showLine.replace('{n}', i + 1)}
              aria-current={i === active}
              onClick={() => setActive(i)}
            />
          ))}
          {motionOk && (
            <button type="button" className="fhero__pause" onClick={() => setPaused(p => !p)} aria-label={paused ? h.play : h.pause}>
              {paused ? <RiPlayFill aria-hidden="true" /> : <RiPauseFill aria-hidden="true" />}
            </button>
          )}
        </div>
      </div>
    </section>
  )
}

// Casa Momo-style statement: the sentence lights up word by word as it scrolls through
// the screen, then a classroom photo opens out from an arched window. Both read one
// scroll value, --p (0 to 1), written straight to the element, so React never re-renders.
function useScrollProgress(ref, { start = 0.85, end = 0.25 } = {}) {
  const motionOk = useMotionAllowed()
  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (!motionOk) { el.style.setProperty('--p', 1); return }
    let frame = 0
    const update = () => {
      frame = 0
      const r = el.getBoundingClientRect()
      const vh = window.innerHeight
      const p = (vh * start - r.top) / (vh * start - vh * end + r.height * 0.4)
      el.style.setProperty('--p', Math.min(1, Math.max(0, p)).toFixed(3))
    }
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update) }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [ref, motionOk, start, end])
}

function Statement({ about, photoAlt }) {
  const words = useRef(null)
  const photo = useRef(null)
  useScrollProgress(words)
  useScrollProgress(photo, { start: 1, end: 0.15 })

  const parts = [
    ...about.before.split(' ').map(w => [w, false]),
    ...about.em.split(' ').map(w => [w, true]),
    ...about.after.split(' ').map(w => [w, false]),
  ]

  return (
    <section className="section statement" aria-labelledby="statement-label">
      <div className="container">
        <p id="statement-label" className="intro__label">{about.label}</p>
        <p className="statement__text" ref={words} style={{ '--n': parts.length }}>
          <span className="sr-only">{about.before} {about.em} {about.after}</span>
          <span aria-hidden="true">
            {parts.map(([w, em], i) => (
              <span key={i} className={`statement__word ${em ? 'is-em' : ''}`} style={{ '--i': i }}>{w} </span>
            ))}
          </span>
        </p>
        <figure className="statement__photo" ref={photo}>
          <img src="/img/pk-class-wide.webp" alt={photoAlt} width="800" height="533" loading="lazy" />
        </figure>
      </div>
    </section>
  )
}

// Every story section opens the same way: a small label, then one statement.
function SectionIntro({ id, label, title, light = false }) {
  return (
    <div className={`intro ${light ? 'intro--light' : ''}`}>
      <p className="intro__label">{label}</p>
      <h2 id={id} className="intro__title">{title}</h2>
    </div>
  )
}

// Each step is a card that sticks under the header; the next one slides up over it,
// leaving the earlier ones' tops showing like a stack of index cards. CSS only.
function Journey({ data }) {
  return (
    <section className="journey-map" aria-labelledby="journey-title">
      <div className="container">
        <SectionIntro id="journey-title" label={data.label} title={data.title} light />
        <ol className="stack">
          {data.steps.map((s, i) => (
            <li key={s.pill} className={`stack__card stack__card--${s.tone}`} style={{ '--i': i }}>
              <p className="stack__pill">{s.pill}</p>
              <div className="stack__text">
                <h3 className="stack__head">{s.head}</h3>
                <p className="stack__body">{s.body}</p>
              </div>
              <span className="stack__n" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

function Why({ data }) {
  const [active, setActive] = useState(0)
  return (
    <section className="section why" aria-labelledby="why-title">
      <div className="container">
        <SectionIntro id="why-title" label={data.label} title={data.title} />
      </div>
      <div className="container why__grid">
        <div className="why__deck" aria-hidden="true">
          {data.items.map((item, i) => {
            const offset = (i - active + data.items.length) % data.items.length
            return (
              <img
                key={item.img}
                src={item.img}
                alt=""
                width="800"
                height="600"
                loading="lazy"
                className="why__card"
                style={{ '--o': offset, zIndex: data.items.length - offset }}
              />
            )
          })}
        </div>
        <div className="why__text">
          <DragScroller label={data.hint} dragLabel={data.drag} onActiveChange={setActive} className="why__track">
            {data.items.map((item, i) => (
              <article key={item.title} className={`why__col ${i === active ? 'is-active' : ''}`}>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </article>
            ))}
          </DragScroller>
        </div>
      </div>
    </section>
  )
}

// Questions families raise before starting, one tab each, answered plainly. Real,
// consented testimonials can take the same shape later: a tab per family, quote and photo.
const questionPhotos = ['/img/pk-notes.webp', '/img/pk-reading.webp', '/img/pk-classroom.webp', '/img/pk-uniform.webp', '/img/pk-class-wide.webp']

function Testimonials({ data }) {
  return (
    <section className="section testimonials" aria-labelledby="tm-title">
      <div className="container">
        <SectionIntro id="tm-title" label={data.label} title={data.title} />
        <Tabs
          label={data.title}
          className="questions"
          tabs={data.items.map(item => ({ id: item.tag, label: item.tag }))}
          renderPanel={(i) => {
            const item = data.items[i]
            return (
              <figure className="questions__panel">
                <PhotoTile src={questionPhotos[i % questionPhotos.length]} frame="card" alt="" size={800} small={480} sizes="(max-width: 860px) 92vw, 440px" className="questions__media" />
                <div className="questions__text">
                  <blockquote className="questions__quote">“{item.quote}”</blockquote>
                  <figcaption className="questions__answer">{item.answer}</figcaption>
                </div>
              </figure>
            )
          }}
        />
        <Link to="/services#faq" className="link-arrow testimonials__more">{data.more} <RiArrowRightLine aria-hidden="true" /></Link>
      </div>
    </section>
  )
}

export default function Home() {
  const { t } = useLang()
  const h = t.home
  usePageMeta(t.meta.home)

  return (
    <div>
      <Hero h={h.hero} />

      <LogoMarquee />

      <Statement about={h.about} photoAlt={h.hero.photoAlt} />

      <Journey data={h.journey} />
      <Why data={h.why} />
      <Testimonials data={h.testimonials} />

    </div>
  )
}
