import { useState } from 'react'
import { Link } from 'react-router-dom'
import { RiStarFill, RiArrowRightLine } from 'react-icons/ri'
import { catalog, requestLink, subjectName, tutors } from '../content/site'
import { useLang } from '../i18n'
import { usePageMeta } from '../hooks/usePageMeta'
import PageHero from '../components/PageHero'
import './Tutors.css'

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
              <li key={x.id} className={`tcard tcard--${i % 3}`} data-reveal style={{ '--i': i % 4 }}>
                <img className="tcard__img" src={x.pic} alt="" loading="lazy" decoding="async" />
                <span className="tcard__num" dir="ltr">{String(tutors.indexOf(x) + 1).padStart(2, '0')}</span>
                <span className="tcard__badge" dir="ltr">Rs {num(x.rate, 'en')}<small>{p.perHour}</small></span>

                <div className="tcard__body">
                  <h2 dir="ltr">{x.name}</h2>
                  <p className="tcard__cred">{x.cred[lang] ?? x.cred.en}</p>
                  <p className="tcard__facts">
                    <span><RiStarFill aria-hidden="true" />{x.rating.toFixed(1)}</span>
                    <span>{num(x.lessons, lang)} {p.lessons}</span>
                    <span>{x.subjects.map(s => subjectName(s, lang)).join(' · ')}</span>
                  </p>
                  <Link to={requestLink({ level: x.level, subject: x.subjects[0] })} className="btn btn--light tcard__cta"
                    aria-label={`${p.request}: ${x.name}`}>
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
