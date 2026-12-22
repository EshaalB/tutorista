import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  RiArrowRightLine, RiArrowDownSLine, RiStarFill,
  RiGraduationCapLine, RiTranslate2,
} from 'react-icons/ri'
import { useLang } from '../i18n'
import Accordion from '../components/Accordion'
import { useMotionAllowed } from '../a11y'
import { examLogos, requestLink } from '../content/site'
import { usePageMeta } from '../hooks/usePageMeta'
import './Home.css'

// The intro sentence with small rounded photos set into the line where [1], [2], [3] sit.
const introPics = { 1: '/img/live-lesson.webp', 2: '/img/join-tutor.webp', 3: '/img/join-student.webp' }
function IntroText({ text }) {
  return text.split(/\[(\d)\]/).map((part, i) => (i % 2
    ? <img key={i} className="intro__pic" src={introPics[part]} alt="" loading="lazy" style={{ '--k': part }} />
    : part))
}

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
function Hero({ h }) {
  return (
    <section className="phero" aria-labelledby="hero-title">
      <div className="phero__media shade" aria-hidden="true">
        <img src="/img/hero.webp" alt="" width="2400" height="1600" fetchPriority="high" />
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
        <ul className="phero__proofs">
          {h.proofs.map(pr => (
            <li key={pr.unit}>
              <strong><span dir="ltr">{pr.num}</span> <em>{pr.unit}</em></strong>
              <span>{pr.label}</span>
            </li>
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
          <div className="join__media shade" aria-hidden="true">
            <img key={role} className="join__img" src={role === 'student' ? '/img/join-student.webp' : '/img/join-tutor.webp'} alt="" loading="lazy" />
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
                  <div className="call shade">
                    <img src="/img/live-lesson.webp" alt="" loading="lazy" />
                    <span className="call__live">{data.live}</span>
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
        <div className="faqs__list" data-reveal><Accordion items={items.slice(0, 6)} marker /></div>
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
      <Hero h={h.hero} />
      <Institutes label={h.marquee} />
      <section className="section intro" aria-label="Tutorista">
        <div className="container"><p className="intro__text" data-reveal><IntroText text={h.intro} /></p></div>
      </section>
      <Works data={h.works} />
      <Join data={h.join} />
      <Questions data={h.faq} items={t.how.faq.items} />
    </div>
  )
}
