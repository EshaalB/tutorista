import { useState } from 'react'
import { Link } from 'react-router-dom'
import { RiStarFill, RiTimeLine, RiTranslate2, RiShieldCheckLine, RiArrowRightLine } from 'react-icons/ri'
import { catalog, requestLink, subjectName, tutors } from '../content/site'
import { useLang } from '../i18n'
import { usePageMeta } from '../hooks/usePageMeta'
import PageHero from '../components/PageHero'
import './Tutors.css'

const initials = (name) => name.split(' ').map(w => w[0]).join('').slice(0, 2)
const num = (n, lang) => n.toLocaleString(lang === 'ur' ? 'ur-PK' : 'en-PK')

// Tutor cards: who they are and what they cost first, the proof underneath,
// one request button. A level filter keeps the grid short.
export default function Tutors() {
  const { t, lang } = useLang()
  const p = t.tutorsPage
  usePageMeta(t.meta.tutors)
  const [level, setLevel] = useState('all')
  const shown = level === 'all' ? tutors : tutors.filter(x => x.level === level)

  return (
    <>
      <PageHero title={p.title} soft={p.soft} lead={p.lead} img="/img/live-lesson.webp" />
      <section className="section tutors">
        <div className="container">
          <div className="tutors__filter" role="group" aria-label={p.filter}>
            {['all', ...catalog.map(c => c.id)].map(id => (
              <button key={id} type="button" aria-pressed={level === id} onClick={() => setLevel(id)}>
                {id === 'all' ? p.all : t.levels[id].label}
              </button>
            ))}
          </div>

          <ul className="tcards">
            {shown.map((x, i) => (
              <li key={x.id} className="tcard" data-reveal style={{ '--i': i % 3 }}>
                <div className="tcard__top">
                  <span className={`tcard__avatar tone-${x.tone}`} aria-hidden="true" dir="ltr">{initials(x.name)}</span>
                  <div className="tcard__who">
                    <h2 dir="ltr">{x.name}</h2>
                    <p>{x.cred[lang] ?? x.cred.en}</p>
                  </div>
                  <span className="tcard__verified"><RiShieldCheckLine aria-hidden="true" />{p.profile}</span>
                </div>

                <ul className="tcard__subjects">
                  {x.subjects.map(s => <li key={s}>{subjectName(s, lang)}</li>)}
                </ul>

                <p className="tcard__bio">{x.bio[lang] ?? x.bio.en}</p>

                <dl className="tcard__stats">
                  <div><dt>{p.rating}</dt><dd><RiStarFill aria-hidden="true" />{x.rating.toFixed(1)} <span>({num(x.reviews, lang)})</span></dd></div>
                  <div><dt>{p.lessons}</dt><dd>{num(x.lessons, lang)}</dd></div>
                  <div><dt>{p.years}</dt><dd>{num(x.years, lang)}</dd></div>
                </dl>

                <ul className="tcard__meta">
                  <li><RiTimeLine aria-hidden="true" />{x.slots[lang] ?? x.slots.en}</li>
                  <li><RiTranslate2 aria-hidden="true" />{x.langs.join(', ')}</li>
                </ul>

                <div className="tcard__foot">
                  <p className="tcard__rate"><strong dir="ltr">Rs {num(x.rate, 'en')}</strong> <span>{p.perHour}</span></p>
                  <Link to={requestLink({ level: x.level, subject: x.subjects[0] })} className="btn btn--primary tcard__cta">
                    {p.request} <RiArrowRightLine aria-hidden="true" />
                  </Link>
                </div>
              </li>
            ))}
          </ul>
          <p className="tutors__note">{p.note}</p>
        </div>
      </section>
    </>
  )
}
