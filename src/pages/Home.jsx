import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  RiArrowRightLine, RiArrowDownSLine, RiStarFill,
  RiGraduationCapLine, RiTranslate2,
} from 'react-icons/ri'
import { useLang } from '../i18n'
import { useMotionAllowed } from '../a11y'
import { examLogos, requestLink } from '../content/site'
import { usePageMeta } from '../hooks/usePageMeta'
import './Home.css'

// Sections and cards marked data-reveal fade and rise once as they scroll into view.
// With motion off (Lite mode or the OS setting) everything is simply shown.
function useReveal() {
  const motionOk = useMotionAllowed()
  useEffect(() => {
    const els = [...document.querySelectorAll('[data-reveal]')]
    if (!motionOk) { els.forEach(el => el.classList.add('is-in')); return }
    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target) } })
    }, { threshold: 0.15, rootMargin: '0px 0px -8% 0px' })
    els.forEach(el => io.observe(el))
    return () => io.disconnect()
  }, [motionOk])
}

// One calm photo, the promise on the quiet side of it, one action, and four small
// figures along the bottom edge. The details come further down the page.
function Hero({ h, stats }) {
  return (
    <section className="phero" aria-labelledby="hero-title">
      <div className="phero__media" aria-hidden="true">
        <img src="/img/pk-reading.webp" alt="" width="800" height="450" fetchPriority="high" />
      </div>
      <div className="container phero__inner">
        <div className="phero__body">
          <h1 id="hero-title" className="phero__title">
            <span>{h.titleA}</span> <span className="phero__soft">{h.titleB}</span>
          </h1>
          <p className="phero__lead">{h.lead}</p>
          <div className="phero__actions">
            <Link to={requestLink()} className="btn phero__btn phero__btn--main">{h.cta} <RiArrowRightLine aria-hidden="true" /></Link>
          </div>
        </div>
        <ul className="phero__stats">
          {stats.map(st => (
            <li key={st.label}><strong dir="ltr"><CountUp value={st.num} /></strong><span>{st.label}</span></li>
          ))}
        </ul>
      </div>
    </section>
  )
}

// Boards, universities and tests in a slow marquee that fades out at the edges. The list
// is drawn twice so the loop is seamless; the copy is hidden from screen readers.
function Institutes({ label }) {
  const row = (copy) => (
    <ul className="marquee__group" aria-hidden={copy || undefined}>
      {examLogos.map(l => (
        <li key={l.src} className="marquee__item" title={l.alt}>
          <img src={l.src} alt={copy ? '' : l.alt} loading="lazy" />
          <span dir="ltr">{l.name}</span>
        </li>
      ))}
    </ul>
  )
  return (
    <section className="institutes" aria-label={label}>
      <div className="marquee">
        <div className="marquee__track">{row(false)}{row(true)}</div>
      </div>
    </section>
  )
}

// Student or tutor: one card with a switch, a photo on one side and the offer on the
// other (after Preply's "Become a tutor").
function Join({ data }) {
  const [role, setRole] = useState('student')
  return (
    <section className="section join" aria-labelledby="join-title">
      <div className="container">
        <div className="join__card" data-reveal>
          <div className="join__media" aria-hidden="true">
            <img key={role} className="join__img" src={role === 'student' ? '/img/pk-uniform.webp' : '/video/hero.webp'} alt="" loading="lazy" />
          </div>
          <div className={`join__panel join__panel--${role}`}>
            <div className="join__switch" role="tablist" aria-label={data.label}>
              {['student', 'tutor'].map(r => (
                <button key={r} type="button" role="tab" aria-selected={role === r} className={role === r ? 'is-on' : ''} onClick={() => setRole(r)}>
                  {data[r].tab}
                </button>
              ))}
            </div>
            <div className="join__bodies">
              {['student', 'tutor'].map(r => {
                const d = data[r]
                const on = r === role
                return (
                  <div key={r} className={`join__body ${on ? 'is-on' : ''}`} role="tabpanel" aria-hidden={!on} inert={!on}>
                    <h2 id={on ? 'join-title' : undefined} className="join__title">{d.title}</h2>
                    <p className="join__text">{d.body}</p>
                    <ul className="join__points">
                      {d.points.map(p => <li key={p}>{p}</li>)}
                    </ul>
                    <Link to={r === 'student' ? requestLink() : requestLink({ role: 'tutor' })} className="btn join__cta">{d.cta} <RiArrowRightLine aria-hidden="true" /></Link>
                    <Link to={r === 'student' ? '/plans' : '/plans#faq'} className="join__link">{d.link}</Link>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

// Counts a figure like "85%" or "30+" up from zero the first time it scrolls into view.
function CountUp({ value }) {
  const motionOk = useMotionAllowed()
  const ref = useRef(null)
  const match = value.match(/^(\D*)(\d+)(.*)$/)
  const [n, setN] = useState(match && motionOk ? 0 : null)

  useEffect(() => {
    if (!match || !motionOk || !ref.current) return
    const target = Number(match[2])
    let raf
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return
      io.disconnect()
      const t0 = performance.now()
      const tick = (now) => {
        const p = Math.min(1, (now - t0) / 900)
        setN(Math.round(target * (1 - Math.pow(1 - p, 3))))
        if (p < 1) raf = requestAnimationFrame(tick)
      }
      raf = requestAnimationFrame(tick)
    }, { threshold: 0.6 })
    io.observe(ref.current)
    return () => { io.disconnect(); cancelAnimationFrame(raf) }
  }, [value, motionOk]) // eslint-disable-line react-hooks/exhaustive-deps

  if (!match || n === null) return <span ref={ref}>{value}</span>
  return <span ref={ref} aria-label={value}><span aria-hidden="true">{match[1]}{n}{match[3]}</span></span>
}

// How it works as three cards, each with a small picture of that step (after Preply).
function Works({ data }) {
  const scores = [54, 61, 66, 73, 81]
  return (
    <section className="section works" aria-labelledby="works-title">
      <div className="container">
        <h2 id="works-title" className="works__title" data-reveal>{data.title}</h2>
        <ol className="works__grid">
          {data.steps.map((step, i) => (
            <li key={step.title} className={`works__card works__card--${i + 1}`} data-reveal style={{ '--i': i }}>
              <span className="works__num" aria-hidden="true">{i + 1}</span>
              <h3>{step.title}</h3>
              <p>{step.body}</p>
              <div className="works__visual" aria-hidden="true">
                {i === 0 && (
                  <div className="tcards">
                    {data.tutors.map(tu => (
                      <div key={tu.name} className="tcard">
                        <span className="tcard__avatar">{tu.name.split(' ').map(w => w[0]).join('')}</span>
                        <span className="tcard__body">
                          <strong dir="ltr">{tu.name}</strong>
                          <small><RiGraduationCapLine /> {tu.subject}</small>
                          <small><RiTranslate2 /> {tu.langs}</small>
                        </span>
                        <span className="tcard__meta">
                          <b><RiStarFill /> {tu.rating}</b>
                          <small>{tu.rate}</small>
                        </span>
                      </div>
                    ))}
                  </div>
                )}
                {i === 1 && (
                  <div className="call">
                    <img src="/video/hero.webp" alt="" loading="lazy" />
                    <span className="call__live">{data.live}</span>
                    <img className="call__self" src="/img/pk-reading.webp" alt="" loading="lazy" />
                  </div>
                )}
                {i === 2 && (
                  <div className="progress">
                    <p className="progress__label">{data.paper}</p>
                    <div className="progress__bars">
                      {scores.map((v, k) => (
                        <span key={k} className="progress__bar" style={{ '--v': v }}>
                          <b>{v}%</b>
                          <small>{data.weeks[k]}</small>
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

// One clean list of questions that open in place (after Maqsad).
function Questions({ data, items }) {
  return (
    <section className="section faqs" aria-labelledby="q-title">
      <div className="container faqs__inner">
        <h2 id="q-title" className="faqs__title" data-reveal>{data.titleA} <em>{data.titleEm}</em></h2>
        <div className="faqs__list" data-reveal>
          {items.slice(0, 6).map(item => (
            <details key={item.q} className="faqs__item">
              <summary>{item.q}<RiArrowDownSLine aria-hidden="true" /></summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>
        <Link to="/plans#faq" className="link-arrow faqs__more">{data.more} <RiArrowRightLine aria-hidden="true" /></Link>
      </div>
    </section>
  )
}

export default function Home() {
  const { t } = useLang()
  const h = t.home
  usePageMeta(t.meta.home)
  useReveal()

  return (
    <div>
      <Hero h={h.hero} stats={h.about.stats.slice(0, 3)} />
      <Institutes label={h.marquee} />
      <Works data={h.works} />
      <Join data={h.join} />
      <Questions data={h.faq} items={t.how.faq.items} />
    </div>
  )
}
