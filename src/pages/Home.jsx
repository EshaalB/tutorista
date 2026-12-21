import { useEffect, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  RiArrowRightLine, RiPauseFill, RiPlayFill, RiCheckLine, RiCheckboxCircleFill, RiShieldCheckFill,
  RiBookOpenLine, RiGraduationCapLine, RiTrophyLine, RiTranslate2,
} from 'react-icons/ri'
import { useLang } from '../i18n'
import { useMotionAllowed } from '../a11y'
import { PhotoTile } from '../components/Motifs'
import { catalog, examLogos, requestLink, subjectName } from '../content/site'
import TeamShowcase from '../components/TeamShowcase'
import { usePageMeta } from '../hooks/usePageMeta'
import './Home.css'

// Mosaic hero: the promise and a working search on the left, real classrooms on the right.
// The search goes straight to a request for that level and subject.
function Hero({ h, checks }) {
  const { t, lang } = useLang()
  const navigate = useNavigate()
  const motionOk = useMotionAllowed()
  const [paused, setPaused] = useState(false)
  const [level, setLevel] = useState('')
  const [subject, setSubject] = useState('')
  const videoRef = useRef(null)
  const s = h.search
  const m = h.mosaic

  useEffect(() => {
    const v = videoRef.current
    if (!v) return
    if (motionOk && !paused) v.play().catch(() => {})
    else v.pause()
  }, [motionOk, paused])

  const subjects = level ? catalog.find(c => c.id === level).subjects : [...new Set(catalog.flatMap(c => c.subjects))]
  const submit = (e) => {
    e.preventDefault()
    navigate(requestLink({ level: level || undefined, subject: subject || undefined }))
  }

  return (
    <section className="mhero" aria-labelledby="hero-title">
      <div className="container mhero__grid">
        <div className="mhero__text">
          <h1 id="hero-title" className="mhero__title">
            {h.titleA} <em>{h.titleB}</em>
          </h1>
          <p className="mhero__lead">{h.lead}</p>

          <form className="finder" onSubmit={submit} aria-label={s.label}>
            <label className="finder__field">
              <span>{s.level}</span>
              <select value={level} onChange={(e) => { setLevel(e.target.value); setSubject('') }}>
                <option value="">{s.anyLevel}</option>
                {catalog.map(c => <option key={c.id} value={c.id}>{t.levels[c.id].label}</option>)}
              </select>
            </label>
            <label className="finder__field">
              <span>{s.subject}</span>
              <select value={subject} onChange={(e) => setSubject(e.target.value)}>
                <option value="">{s.anySubject}</option>
                {subjects.map(x => <option key={x} value={x}>{subjectName(x, lang)}</option>)}
              </select>
            </label>
            <button type="submit" className="btn btn--primary finder__go">{s.go} <RiArrowRightLine aria-hidden="true" /></button>
          </form>

          <ul className="mhero__promises">
            {h.promises.map(p => <li key={p}><RiCheckboxCircleFill aria-hidden="true" />{p}</li>)}
          </ul>
        </div>

        <div className="mosaic">
          <div className="mosaic__tile mosaic__video">
            <video ref={videoRef} muted loop playsInline preload="metadata" poster="/video/hero.webp" aria-label={h.videoAlt}>
              <source src="/video/hero-mobile.mp4" type="video/mp4" media="(max-width: 640px)" />
              <source src="/video/hero.mp4" type="video/mp4" />
            </video>
            <span className="mosaic__badge"><RiShieldCheckFill aria-hidden="true" />{m.verified}</span>
            {motionOk && (
              <button type="button" className="mosaic__pause" onClick={() => setPaused(p => !p)} aria-label={paused ? h.play : h.pause}>
                {paused ? <RiPlayFill aria-hidden="true" /> : <RiPauseFill aria-hidden="true" />}
              </button>
            )}
          </div>
          <div className="mosaic__tile mosaic__photo mosaic__tall">
            <img src="/img/pk-uniform.webp" alt={h.photoAlt} width="800" height="1067" fetchPriority="high" />
          </div>
          <div className="mosaic__tile mosaic__checks">
            <p className="mosaic__label">{m.checksTitle}</p>
            <ul>
              {checks.map((c, i) => <li key={c.title} style={{ '--i': i }}><RiCheckLine aria-hidden="true" />{c.title}</li>)}
            </ul>
          </div>
          <div className="mosaic__tile mosaic__photo">
            <img src="/img/pk-reading.webp" alt="" width="800" height="450" loading="lazy" />
          </div>
          <div className="mosaic__tile mosaic__free">
            <p className="mosaic__num">{m.freeNum}</p>
            <p>{m.freeText}</p>
          </div>
        </div>
      </div>
    </section>
  )
}

// Boards, universities and tests, each in the same size tile so no logo shouts louder.
function Institutes({ label, note }) {
  return (
    <section className="institutes" aria-labelledby="inst-title">
      <div className="container">
        <h2 id="inst-title" className="institutes__label">{label}</h2>
        <ul className="institutes__grid">
          {examLogos.map(l => (
            <li key={l.src} className="institutes__tile" title={l.alt}>
              <span className="institutes__logo"><img src={l.src} alt="" loading="lazy" /></span>
              <span className="institutes__name" dir="ltr">{l.name}</span>
            </li>
          ))}
        </ul>
        <p className="institutes__note">{note}</p>
      </div>
    </section>
  )
}

const levelIcons = { cambridge: RiBookOpenLine, board: RiGraduationCapLine, entry: RiTrophyLine, language: RiTranslate2 }

// Start from the exam, like Maqsad: one card per level, straight into a request for it.
function Exams({ data, levels, subjectCount }) {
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

function Statement({ about }) {
  return (
    <section className="section statement" aria-label={about.label}>
      <div className="container">
        <p className="statement__text">
          {about.before} <em>{about.em}</em> {about.after}
        </p>
        <ul className="stats">
          {about.stats.map(s => (
            <li key={s.label} className="stats__item">
              <strong className="stats__num" dir="ltr"><CountUp value={s.num} /></strong>
              <span className="stats__label">{s.label}</span>
            </li>
          ))}
        </ul>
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
      <Hero h={h.hero} checks={t.how.checks.items} />
      <Institutes label={h.marquee} note={h.marqueeNote} />
      <Statement about={h.about} />
      <Exams data={h.exams} levels={t.levels} subjectCount={t.nav.subjectCount} />
      <Journey data={h.journey} ui={h.ui} />
      <Who data={h.why} />
      <TeamShowcase>
        <Link to="/about" className="link-arrow tshow__more">{t.about.team.more} <RiArrowRightLine aria-hidden="true" /></Link>
      </TeamShowcase>
      <Questions data={h.testimonials} />
      <Closing words={h.closing} />
    </div>
  )
}
