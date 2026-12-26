import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  RiArrowRightLine, RiArrowDownSLine, RiStarFill, RiCheckLine,
  RiGraduationCapLine, RiTranslate2, RiSearchLine,
} from 'react-icons/ri'
import { useLang } from '../i18n'
import SearchDialog from '../components/SearchDialog'
import { examLogos, requestLink, subjectName, tutors } from '../content/site'
import { usePageMeta } from '../hooks/usePageMeta'
import { useMoney } from '../hooks/useMoney'
import './Home.css'
import { srcSet } from '../lib/img'

// The intro sentence with small rounded photos set into the line where [1], [2], [3] sit.
const introPics = { 1: '/img/live-lesson.webp', 2: '/img/join-tutor.webp', 3: '/img/join-student.webp' }
function IntroText({ text }) {
  return text.split(/\[(\d)\]/).map((part, i) => (i % 2
    ? <img key={i} className="intro__pic" src={introPics[part].replace('.webp', '-400.webp')} alt="" loading="lazy" style={{ '--k': part }} />
    : part))
}

// One calm photo, the promise on the quiet side of it, one action, and four small
// figures along the bottom edge. The details come further down the page.
function Hero({ h }) {
  const money = useMoney()
  const [searching, setSearching] = useState(false)
  const [query, setQuery] = useState('')
  return (
    <section className="phero" aria-labelledby="hero-title">
      <div className="phero__media shade" aria-hidden="true">
        <img src="/img/hero.webp" srcSet={srcSet('/img/hero.webp')} sizes="100vw" alt="" width="2400" height="1600" fetchPriority="high" />
      </div>
      <div className="container phero__inner">
        <div className="phero__body">
          <h1 id="hero-title" className="phero__title">
            <span>{h.titleA}</span> <span className="phero__soft">{h.titleB}</span>
          </h1>
          <p className="phero__lead">{h.leadStrong} {h.lead}</p>
          <div className="phero__actions">
            <Link to={requestLink()} className="btn phero__btn phero__btn--main">{h.cta} <RiArrowRightLine aria-hidden="true" /></Link>
            <form className="phero__search" role="search" onSubmit={(e) => { e.preventDefault(); setQuery(e.currentTarget.q.value.trim()); setSearching(true) }}>
              <RiSearchLine aria-hidden="true" />
              <input name="q" type="search" aria-label={h.searchLabel} placeholder={h.searchHint} autoComplete="off" />
              <button type="submit" className="phero__search-go" aria-label={h.searchGo}><RiArrowRightLine aria-hidden="true" /></button>
            </form>
          </div>
          {searching && <SearchDialog initialQuery={query} onClose={() => setSearching(false)} />}
        </div>
        <ul className="phero__stats">
          {h.proofs.map(pr => (
            <li key={pr.label}><strong dir="ltr">{money(pr.num)}</strong> <span>{pr.label}</span></li>
          ))}
          <li className="phero__stats-note">{h.proofsNote}</li>
        </ul>
      </div>
    </section>
  )
}

// Boards, universities and tests in a slow marquee that fades out at the edges. The list
// is drawn twice so the loop is seamless; the copy is hidden from screen readers.
function Institutes({ label, note }) {
  const row = (copy) => (
    <ul className="marquee__group" aria-hidden={copy || undefined}>
      {examLogos.map(l => (
        <li key={l.src} className="marquee__item" title={l.alt}>
          <img src={l.src} alt="" width={l.w} height={l.h || 96} loading="lazy" />
          <span dir="ltr">{l.name}</span>
        </li>
      ))}
    </ul>
  )
  return (
    <section className="institutes" aria-label={label}>
      <p className="institutes__label">{label}</p>
      <div className="marquee">
        <div className="marquee__track">{row(false)}{row(true)}</div>
      </div>
      <p className="institutes__note">{note}</p>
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
            <img key={role} className="join__img" src={role === 'student' ? '/img/join-student.webp' : '/img/join-tutor.webp'} srcSet={srcSet(role === 'student' ? '/img/join-student.webp' : '/img/join-tutor.webp')} sizes="(max-width: 860px) 100vw, 42vw" alt="" loading="lazy" />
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
                    <div className="join__actions">
                      <Link to={r === 'student' ? requestLink() : requestLink({ role: 'tutor' })} className="btn join__cta">{d.cta} <RiArrowRightLine aria-hidden="true" /></Link>
                      <Link to={r === 'student' ? '/plans' : '/faq'} className="join__link">{d.link}</Link>
                    </div>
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

// After Dovv Studio: big tilted cards on a dark band, joined by a loose line, each with a
// photo of that step behind it and a sticker on its corner.
const stepPics = ['/img/join-tutor.webp', '/img/live-lesson.webp', '/img/step-progress.webp']
function Works({ data }) {
  return (
    <section className="section works" aria-labelledby="works-title">
      <div className="container">
        <h2 id="works-title" className="works__title" data-reveal>{data.title}</h2>
        <div className="works__track">
          <ol className="works__grid">
            {data.steps.map((step, i) => (
              <li key={step.title} className={`works__card works__card--${i + 1}`} data-reveal style={{ '--i': i }}>
                <img className="works__bg" src={stepPics[i]} srcSet={srcSet(stepPics[i])} sizes="(max-width: 760px) 86vw, 33vw" alt="" loading="lazy" />
                <span className="works__badge">{step.badge}</span>
                <div className="works__text">
                  <h3>{step.title}</h3>
                  <p>{step.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}

// One clean list of questions that open in place (after Maqsad).
// What parents and students say: a score up top, then cards in columns. The first
// review is the long one and gets the dark card. On phones the cards swipe sideways.
// What a family gets back after a request, built in code: two tutors who teach the
// exact subject and board, their rate and a first-lesson slot, the best fit marked.
function Shortlist({ data }) {
  const money = useMoney()
  const { lang } = useLang()
  const picks = ['ayesha', 'usman'].map(id => tutors.find(x => x.id === id))
  const initials = (n) => n.split(' ').map(w => w[0]).join('')
  return (
    <section className="section shortlist" aria-labelledby="shortlist-title">
      <div className="container shortlist__grid">
        <div className="shortlist__text" data-reveal>
          <h2 id="shortlist-title">{data.title}</h2>
          <p>{data.lead}</p>
          <ul>{data.points.map(p => <li key={p}><RiCheckLine aria-hidden="true" />{p}</li>)}</ul>
          <Link to={requestLink()} className="btn btn--primary">{data.cta} <RiArrowRightLine aria-hidden="true" /></Link>
        </div>
        <figure className="slcard" aria-label={data.label} data-reveal style={{ '--i': 1 }}>
          <div className="slcard__top">
            <span className="slcard__brand">Tutorista</span>
            <span className="slcard__sent">{data.sent}</span>
          </div>
          <p className="slcard__heading">{data.heading}</p>
          <p className="slcard__req">{data.request}</p>
          <ul className="slcard__list">
            {picks.map((x, i) => (
              <li key={x.id} className={`slrow ${i === 0 ? 'is-best' : ''}`}>
                <span className="slrow__avatar" aria-hidden="true" dir="ltr">{initials(x.name)}</span>
                <div className="slrow__who">
                  <p className="slrow__name"><bdi>{x.name}</bdi>{i === 0 && <span className="slrow__best">{data.best}</span>}</p>
                  <p className="slrow__cred">{x.cred[lang] ?? x.cred.en}</p>
                  <p className="slrow__facts">
                    <span><RiStarFill aria-hidden="true" />{x.rating.toFixed(1)}</span>
                    <span>{x.subjects.map(s => subjectName(s, lang)).join(' · ')}</span>
                    <span>{data.trial}: {data.slots[i]}</span>
                  </p>
                </div>
                <div className="slrow__end">
                  <p className="slrow__rate"><bdi dir="ltr">{money(`Rs ${x.rate.toLocaleString('en')}`)}</bdi> <small>{data.perHour}</small></p>
                  <span className="slrow__choose" aria-hidden="true">{data.choose}</span>
                </div>
              </li>
            ))}
          </ul>
          <p className="slcard__more">{data.more}</p>
        </figure>
      </div>
    </section>
  )
}

function Reviews({ data }) {
  const initials = (n) => n.split(' ').map(w => w[0]).join('').slice(0, 2)
  return (
    <section className="section reviews" aria-labelledby="reviews-title">
      <div className="container">
        <div className="reviews__head" data-reveal>
          <h2 id="reviews-title" className="sec-title">{data.title} <span>{data.soft}</span></h2>
          <div className="reviews__score">
            <strong dir="ltr">{data.score}</strong>
            <div>
              <span className="reviews__stars" aria-hidden="true">{[0, 1, 2, 3, 4].map(i => <RiStarFill key={i} />)}</span>
              <span>{data.scoreLabel}</span>
            </div>
          </div>
        </div>

        <ul className="reviews__list">
          {data.items.map((r, i) => (
            <li key={r.name} className={`review review--${i % 6}`} data-reveal style={{ '--i': i % 3 }}>
              <span className="review__sticker">{r.subject}</span>
              <div className="review__top">
                <span className="reviews__stars" role="img" aria-label={`${r.stars}/5`}>{[0, 1, 2, 3, 4].map(s => <RiStarFill key={s} />)}</span>
              </div>
              <p className="review__result">{r.result}</p>
              <blockquote><p>{r.text}</p></blockquote>
              <div className="review__who">
                <span className="review__avatar" aria-hidden="true" dir="ltr">{initials(r.name)}</span>
                <p><strong dir="ltr">{r.name}</strong><span>{r.who} · {r.place}</span></p>
              </div>
            </li>
          ))}
        </ul>
        <p className="reviews__note">{data.note}</p>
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
      <Institutes label={h.marquee} note={h.marqueeNote} />
      <section className="section intro" aria-label="Tutorista">
        <div className="container"><p className="intro__text" data-reveal><IntroText text={h.intro} /></p></div>
      </section>
      <Works data={h.works} />
      <Shortlist data={h.shortlist} />
      <Reviews data={h.reviews} />
      <Join data={h.join} />
    </div>
  )
}
