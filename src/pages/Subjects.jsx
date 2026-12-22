import { useState } from 'react'
import { Link } from 'react-router-dom'
import { RiSearchLine, RiArrowRightLine } from 'react-icons/ri'
import { catalog, requestLink, subjectName, subjectInfo } from '../content/site'
import { useLang } from '../i18n'
import { usePageMeta } from '../hooks/usePageMeta'
import './Subjects.css'

const norm = (s) => s.toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g, '')

// No photo here: the page opens on a search that narrows every level's subjects as
// you type, and each subject is a link that starts a request.
export default function Subjects() {
  const { t, lang } = useLang()
  const p = t.subjectsPage
  usePageMeta(t.meta.subjects)
  const [q, setQ] = useState('')
  const query = norm(q.trim())
  const match = (s) => !query || norm([s, subjectInfo[s]?.ur, subjectInfo[s]?.alias].filter(Boolean).join(' ')).includes(query)
  const levels = catalog.map(c => ({ ...c, shown: c.subjects.filter(match) })).filter(c => c.shown.length)

  return (
    <>
      <header className="subjects-open">
        <div className="container">
          <h1 className="subjects__title">{p.title}</h1>
          <p className="subjects__lead">{p.lead}</p>
          <label className="subjects__search">
            <span className="sr-only">{p.search}</span>
            <RiSearchLine aria-hidden="true" />
            <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder={p.hint} autoComplete="off" />
          </label>
        </div>
      </header>
      <section className="section subjects">
        <div className="container">
          {levels.length ? (
            <div className="subjects__levels">
              {levels.map((c, i) => (
                <section key={c.id} className="subjects__level" aria-labelledby={`lvl-${c.id}`} data-reveal style={{ '--i': i }}>
                  <h2 id={`lvl-${c.id}`}>{t.levels[c.id].label}</h2>
                  <p>{t.levels[c.id].blurb}</p>
                  <ul>
                    {c.shown.map(s => (
                      <li key={s}><Link to={requestLink({ level: c.id, subject: s })}>{subjectName(s, lang)}</Link></li>
                    ))}
                  </ul>
                </section>
              ))}
            </div>
          ) : (
            <p className="subjects__none" role="status">
              {p.none} <Link to="/contact" className="link-arrow">{p.ask} <RiArrowRightLine aria-hidden="true" /></Link>
            </p>
          )}
        </div>
      </section>
    </>
  )
}
