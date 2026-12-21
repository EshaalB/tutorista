import { useState } from 'react'
import { Link } from 'react-router-dom'
import { RiArrowRightLine } from 'react-icons/ri'
import { useLang } from '../i18n'
import TactileHighlight from '../components/ui/tactile-highlight'
import LogoMarquee from '../components/LogoMarquee'
import DragScroller from '../components/DragScroller'
import Tabs from '../components/Tabs'
import { PhotoTile } from '../components/Motifs'
import { usePageMeta } from '../hooks/usePageMeta'
import './Home.css'

// Real classroom photos scattered around the headline like prints on a desk.
// x and y place each print's centre as a share of the stage; r tilts it.
const prints = [
  { src: '/img/pk-classroom', x: 11, y: 20, w: 200, r: -6 },
  { src: '/img/pk-notes', x: 21, y: 58, w: 150, r: 5 },
  { src: '/img/pk-reading', x: 8, y: 84, w: 170, r: -3 },
  { src: '/img/pk-lab', x: 88, y: 16, w: 180, r: 5 },
  { src: '/img/pk-uniform', x: 80, y: 52, w: 140, r: -5 },
  { src: '/img/pk-class-wide', x: 91, y: 82, w: 210, r: 3 },
]

function Hero({ h }) {
  return (
    <section className="chero" aria-labelledby="hero-title">
      <div className="chero__prints" aria-hidden="true">
        {prints.map((p, i) => (
          <img
            key={p.src}
            className="chero__print"
            src={`${p.src}-s.webp`}
            alt=""
            width="480"
            height="360"
            fetchPriority={i < 2 ? 'high' : undefined}
            style={{ '--x': `${p.x}%`, '--y': `${p.y}%`, '--w': `${p.w}px`, '--r': `${p.r}deg`, '--i': i }}
          />
        ))}
      </div>
      <div className="container chero__inner">
        <p className="chero__kicker">{h.kicker}</p>
        <h1 id="hero-title" className="chero__title">
          <span>{h.titleA}</span> <span className="chero__accent">{h.titleB}</span>
        </h1>
        <p className="chero__lead">{h.lead}</p>
        <div className="chero__actions">
          <Link to="/contact" className="btn btn--primary">{h.cta} <RiArrowRightLine aria-hidden="true" /></Link>
          <Link to="/services" className="btn btn--ghost">{h.secondary}</Link>
        </div>
        <dl className="chero__facts">
          {h.stats.map(s => (
            <div key={s.label}>
              <dt>{s.num}</dt>
              <dd>{s.label}</dd>
            </div>
          ))}
        </dl>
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

      <section className="section who">
        <div className="container who__grid">
          <p className="intro__label">{h.about.label}</p>
          <p className="who__text">
            {h.about.before} <TactileHighlight direction="left" delay={0.2}>{h.about.em}</TactileHighlight> {h.about.after}
          </p>
        </div>
      </section>

      <Journey data={h.journey} />
      <Why data={h.why} />
      <Testimonials data={h.testimonials} />

    </div>
  )
}
