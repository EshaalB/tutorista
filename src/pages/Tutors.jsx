import { useState } from 'react'
import { Link } from 'react-router-dom'
import { RiStarFill, RiArrowRightLine, RiCheckLine } from 'react-icons/ri'
import { catalog, requestLink, subjectName, tutors } from '../content/site'
import { useLang } from '../i18n'
import { usePageMeta } from '../hooks/usePageMeta'
import { useMoney } from '../hooks/useMoney'
import PageHero from '../components/PageHero'
import './Tutors.css'
import { srcSet } from '../lib/img'

const num = (n, lang) => n.toLocaleString(lang === 'ur' ? 'ur-PK' : 'en-PK')

// Tutor cards: who they are and what they cost first, the proof underneath,
// one request button. A level filter keeps the grid short.
export default function Tutors() {
  const money = useMoney()
  const { t, lang } = useLang()
  const p = t.tutorsPage
  usePageMeta(t.meta.tutors)
  const [level, setLevel] = useState('all')
  const shown = level === 'all' ? tutors : tutors.filter(x => x.teaches[level])
  // under a level filter, show what the tutor teaches at that level
  const levelOf = (x) => (level === 'all' ? x.level : level)
  const subjectsOf = (x) => (level === 'all' ? x.subjects : x.teaches[level])

  return (
    <>
      <PageHero title={p.title} soft={p.soft} lead={p.lead} img="/img/join-tutor.webp" />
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
                <img className="tcard__img" src={x.pic} srcSet={srcSet(x.pic)} sizes="(max-width: 700px) 120px, (max-width: 1000px) 50vw, 370px" alt="" width="1200" height="1500" loading="lazy" decoding="async" />
                <div className="tcard__body">
                  <div className="tcard__head">
                    <h2><bdi>{x.name}</bdi></h2>
                    <p className="tcard__rate"><bdi dir="ltr">{money(`Rs ${num(x.rate, 'en')}`)}</bdi> <small>{p.perHour}</small></p>
                  </div>
                  <p className="tcard__cred">{x.cred[lang] ?? x.cred.en}</p>
                  <p className="tcard__checks"><i aria-hidden="true"><RiCheckLine /></i>{p.checked}</p>
                  <p className="tcard__teaches">{t.levels[levelOf(x)].tag || t.levels[levelOf(x)].label}: {subjectsOf(x).map(s => subjectName(s, lang)).join(lang === 'ur' ? '، ' : ', ')}</p>
                  <p className="tcard__facts">
                    <span><RiStarFill aria-hidden="true" />{x.rating.toFixed(1)}</span>
                    <span>{num(x.lessons, lang)} {p.lessons}</span>
                    <span>{num(x.years, lang)} {p.yrs}</span>
                  </p>
                  <Link to={requestLink({ level: levelOf(x), subject: subjectsOf(x)[0] })} className="btn btn--ghost tcard__cta" aria-label={`${p.request}: ${x.name}`}>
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
