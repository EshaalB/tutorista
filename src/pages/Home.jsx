import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  RiArrowRightLine, RiPauseFill, RiPlayFill,
  RiShieldCheckLine, RiPriceTag3Line, RiWallet3Line, RiComputerLine,
  RiBookOpenLine, RiGraduationCapLine, RiTrophyLine, RiTranslate2,
} from 'react-icons/ri'
import { useLang } from '../i18n'
import { useMotionAllowed } from '../a11y'
import { PhotoTile } from '../components/Motifs'
import { catalog, examLogos, requestLink } from '../content/site'
import { usePageMeta } from '../hooks/usePageMeta'
import './Home.css'

// A real classroom inside a framed panel, the headline on its calm lower-left side
// (Hale), and a yellow strip of plain promises under it (Cambly). The video only plays
// when motion is allowed and always has a pause button.
function Hero({ h, trust }) {
  const motionOk = useMotionAllowed()
  const [paused, setPaused] = useState(false)
  const videoRef = useRef(null)

  useEffect(() => {
    const v = videoRef.current
    if (!v) return
    if (motionOk && !paused) v.play().catch(() => {})
    else v.pause()
  }, [motionOk, paused])

  const icons = [RiShieldCheckLine, RiPriceTag3Line, RiWallet3Line, RiComputerLine]

  return (
    <section className="hhero" aria-labelledby="hero-title">
      <div className="hhero__frame">
        <video
          ref={videoRef}
          className="hhero__video"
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
        <div className="hhero__shade" aria-hidden="true" />

        <div className="hhero__body">
          <h1 id="hero-title" className="hhero__title">
            {h.titleA} <em>{h.titleB}</em>
          </h1>
          <p className="hhero__lead">{h.lead}</p>
          <div className="hhero__actions">
            <Link to="/contact" className="btn btn--gold">{h.cta} <RiArrowRightLine aria-hidden="true" /></Link>
            <Link to="/services" className="btn hhero__ghost">{h.secondary}</Link>
          </div>
        </div>

        {motionOk && (
          <button type="button" className="hhero__pause" onClick={() => setPaused(p => !p)} aria-label={paused ? h.play : h.pause}>
            {paused ? <RiPlayFill aria-hidden="true" /> : <RiPauseFill aria-hidden="true" />}
          </button>
        )}
      </div>

      <ul className="trust" aria-label={trust.label}>
        {trust.items.map((item, i) => {
          const Icon = icons[i]
          return <li key={item}><Icon aria-hidden="true" />{item}</li>
        })}
      </ul>
    </section>
  )
}

const levelIcons = { cambridge: RiBookOpenLine, board: RiGraduationCapLine, entry: RiTrophyLine, language: RiTranslate2 }

// Start from the exam, like Maqsad: one card per level, straight into a request for it.
function Exams({ data, levels, subjectCount, logos }) {
  return (
    <section className="section exams" aria-labelledby="exams-title">
      <div className="container">
        <div className="exams__head">
          <h2 id="exams-title" className="t-title">{data.title}</h2>
          <p className="t-lead">{data.lead}</p>
        </div>
        <ul className="exams__grid">
          {catalog.map(c => {
            const Icon = levelIcons[c.id]
            return (
              <li key={c.id}>
                <Link to={requestLink({ level: c.id })} className="exam">
                  <span className="exam__icon" aria-hidden="true"><Icon /></span>
                  <span className="exam__text">
                    <strong>{levels[c.id].label}</strong>
                    <small>{levels[c.id].blurb}</small>
                  </span>
                  <span className="exam__count">{subjectCount.replace('{n}', c.subjects.length)}</span>
                  <RiArrowRightLine className="exam__arrow" aria-hidden="true" />
                </Link>
              </li>
            )
          })}
        </ul>

        <div className="boards">
          <p className="boards__label">{logos.label}</p>
          <ul className="boards__list">
            {examLogos.map(l => (
              <li key={l.src}><img src={l.src} alt={l.alt} height="32" loading="lazy" /></li>
            ))}
          </ul>
          <p className="boards__note">{logos.note}</p>
        </div>
      </div>
    </section>
  )
}

function Statement({ about, photoAlt }) {
  return (
    <section className="section statement" aria-label={about.label}>
      <div className="container">
        <p className="statement__text">
          {about.before} <em>{about.em}</em> {about.after}
        </p>
        <PhotoTile src="/img/pk-class-wide.webp" frame="card" alt={photoAlt} size={800} small={480} sizes="320px" className="statement__photo" />
      </div>
    </section>
  )
}

// Small, believable screens for each step, fanned out like Brilliant's lesson cards.
function StepScreen({ i, ui }) {
  const rate = (n) => ui.rate.replace('{n}', n)
  switch (i) {
    case 0:
      return (
        <div className="scr">
          <p className="scr__label">{ui.request}</p>
          <dl className="scr__fields">
            <div><dt>{ui.subject}</dt><dd>{ui.subjectVal}</dd></div>
            <div><dt>{ui.level}</dt><dd>{ui.levelVal}</dd></div>
            <div><dt>{ui.exam}</dt><dd>{ui.examVal}</dd></div>
          </dl>
        </div>
      )
    case 1:
      return (
        <div className="scr">
          <p className="scr__label">{ui.shortlist}</p>
          <ul className="scr__people">
            {[['AR', 'Ayesha R.', '2,000'], ['BS', 'Bilal S.', '1,800'], ['ZM', 'Zara M.', '2,500']].map(([ini, name, n]) => (
              <li key={ini}><span className="scr__av">{ini}</span><span dir="ltr">{name}</span><b>{rate(n)}</b></li>
            ))}
          </ul>
        </div>
      )
    case 2:
      return (
        <div className="scr">
          <p className="scr__label">{ui.trial}</p>
          <ul className="scr__days">
            {ui.days.map((d, k) => <li key={d} className={k === 2 ? 'is-on' : ''}>{d}</li>)}
          </ul>
          <p className="scr__time">{ui.time}</p>
        </div>
      )
    case 3:
      return (
        <div className="scr scr--call">
          <p className="scr__label"><span className="scr__dot" aria-hidden="true" />{ui.live}</p>
          <div className="scr__tiles">
            <span className="scr__tile">AR</span>
            <span className="scr__tile scr__tile--you">S</span>
          </div>
        </div>
      )
    case 4:
      return (
        <div className="scr">
          <p className="scr__label">{ui.note}</p>
          <p className="scr__note">{ui.noteBody}</p>
        </div>
      )
    default:
      return (
        <div className="scr">
          <p className="scr__label">{ui.score}</p>
          <p className="scr__score">78<small>%</small></p>
          <p className="scr__sub">{ui.up}</p>
          <div className="scr__bars" aria-hidden="true">
            {[52, 58, 66, 78].map(v => <i key={v} style={{ height: `${v}%` }} />)}
          </div>
        </div>
      )
  }
}

function Journey({ data, ui }) {
  const mid = (data.steps.length - 1) / 2
  return (
    <section className="section journey" aria-labelledby="journey-title">
      <div className="container">
        <h2 id="journey-title" className="t-title journey__title">{data.title}</h2>
      </div>
      <ol className="fan">
        {data.steps.map((s, i) => (
          <li key={s.pill} className="fan__card" style={{ '--d': i - mid }}>
            <StepScreen i={i} ui={ui} />
            <div className="fan__text">
              <h3>{s.pill}</h3>
              <p>{s.body}</p>
            </div>
          </li>
        ))}
      </ol>
      <p className="container journey__note">{ui.example}</p>
    </section>
  )
}

// Real reasons people come, on real photos (Hale's "each with their own motivation").
function Who({ data }) {
  return (
    <section className="section who" aria-labelledby="who-title">
      <div className="container">
        <h2 id="who-title" className="t-title who__title">{data.title}</h2>
        <ul className="who__grid">
          {data.items.map(item => (
            <li key={item.title} className="who__item">
              <div className="who__photo">
                <PhotoTile src={item.img} frame="card" alt={item.alt} size={800} small={480} sizes="(max-width: 700px) 92vw, (max-width: 1100px) 46vw, 280px" />
                <span className="who__tag">{item.title}</span>
              </div>
              <p>{item.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

function Questions({ data }) {
  return (
    <section className="section questions" aria-labelledby="q-title">
      <div className="container">
        <h2 id="q-title" className="t-title questions__title">{data.title}</h2>
        <ul className="questions__grid">
          {data.items.map(item => (
            <li key={item.tag} className="qcard">
              <p className="qcard__tag">{item.tag}</p>
              <p className="qcard__q">{item.quote}</p>
              <p className="qcard__a">{item.answer}</p>
            </li>
          ))}
        </ul>
        <Link to="/services#faq" className="link-arrow questions__more">{data.more} <RiArrowRightLine aria-hidden="true" /></Link>
      </div>
    </section>
  )
}

// Three photos with one sentence running across them.
function Closing({ words }) {
  const photos = [['/img/pk-classroom.webp', '50% 35%'], ['/img/pk-reading.webp', '40% 50%'], ['/img/pk-uniform.webp', '50% 25%']]
  return (
    <section className="closing" aria-label={words.join(' ')}>
      <div className="closing__grid" aria-hidden="true">
        {photos.map(([src, pos], i) => (
          <figure key={src} className="closing__item">
            <img src={src} alt="" loading="lazy" style={{ objectPosition: pos }} />
            <figcaption>{words[i]}</figcaption>
          </figure>
        ))}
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
      <Hero h={h.hero} trust={{ label: h.announceLabel, items: h.announce.slice(0, 4) }} />
      <Exams data={h.exams} levels={t.levels} subjectCount={t.nav.subjectCount} logos={{ label: h.marquee, note: h.marqueeNote }} />
      <Statement about={h.about} photoAlt={h.hero.photoAlt} />
      <Journey data={h.journey} ui={h.ui} />
      <Who data={h.why} />
      <Questions data={h.testimonials} />
      <Closing words={h.closing} />
    </div>
  )
}
