import { Link } from 'react-router-dom'
import { catalog, requestLink, subjectName } from '../content/site'
import { useLang } from '../i18n'
import { usePageMeta } from '../hooks/usePageMeta'
import './Subjects.css'

// Every level with its subjects as plain links, each one starting a request.
export default function Subjects() {
  const { t, lang } = useLang()
  usePageMeta(t.meta.subjects)
  return (
    <section className="section subjects">
      <div className="container">
        <h1 className="subjects__title">{t.subjectsPage.title}</h1>
        <p className="subjects__lead">{t.subjectsPage.lead}</p>
        <div className="subjects__levels">
          {catalog.map(c => (
            <section key={c.id} className="subjects__level" aria-labelledby={`lvl-${c.id}`}>
              <h2 id={`lvl-${c.id}`}>{t.levels[c.id].label}</h2>
              <p>{t.levels[c.id].blurb}</p>
              <ul>
                {c.subjects.map(s => (
                  <li key={s}><Link to={requestLink({ level: c.id, subject: s })}>{subjectName(s, lang)}</Link></li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </div>
    </section>
  )
}
