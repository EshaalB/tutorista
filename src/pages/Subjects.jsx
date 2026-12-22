import { Link } from 'react-router-dom'
import { catalog, requestLink, subjectName } from '../content/site'
import { useLang } from '../i18n'
import { usePageMeta } from '../hooks/usePageMeta'
import PageHero from '../components/PageHero'
import './Subjects.css'

// Every level with its subjects as plain links, each one starting a request.
export default function Subjects() {
  const { t, lang } = useLang()
  usePageMeta(t.meta.subjects)
  return (
    <>
    <PageHero title={t.subjectsPage.title} lead={t.subjectsPage.lead} img="/img/subjects-hero.webp" />
    <section className="section subjects">
      <div className="container">
        <div className="subjects__levels">
          {catalog.map((c, i) => (
            <section key={c.id} className="subjects__level" aria-labelledby={`lvl-${c.id}`} data-reveal style={{ '--i': i }}>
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
    </>
  )
}
