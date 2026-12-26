import { Link } from 'react-router-dom'
import { RiArrowRightLine } from 'react-icons/ri'
import PageHero from '../components/PageHero'
import TeamShowcase from '../components/TeamShowcase'
import { requestLink, site } from '../content/site'
import { useLang } from '../i18n'
import { usePageMeta } from '../hooks/usePageMeta'
import './About.css'
import { srcSet } from '../lib/img'

export default function About() {
  const { t } = useLang()
  const a = t.about
  usePageMeta(t.meta.about)

  return (
    <div>
      <PageHero title={a.hero.titleA} soft={a.hero.titleB} lead={a.hero.p1} img="/img/about-teacher.webp" />

      <section className="section about-intro">
        <div className="container"><p className="bigline">{a.hero.p2}</p></div>
      </section>

      <section className="section story">
        <div className="container story__grid">
          <img className="story__media" src="/img/about-class.webp" srcSet={srcSet('/img/about-class.webp')} sizes="(max-width: 860px) 100vw, 40vw" alt={a.story.alt} loading="lazy" />
          <div>
            <h2 className="sec-title">{a.story.title}</h2>
            <p className="story__body">{a.story.body}</p>
          </div>
        </div>
      </section>

      <section className="section principles">
        <div className="container">
          <h2 className="sec-title">{a.principles.title}</h2>
          <ol className="principles__list">
            {a.principles.items.map((p, i) => (
              <li key={p.title} data-reveal style={{ '--i': i }}>
                <span className="principles__num" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                <h3>{p.title}</h3>
                <p>{p.desc}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <TeamShowcase />

      <section className="section band">
        <div className="container">
          <h2 className="sec-title">{a.cta.title}</h2>
          <p className="band__lead">{a.cta.lead}</p>
          <div className="band__actions">
            <Link to={requestLink({ role: 'tutor' })} className="btn btn--light">{a.cta.teach} <RiArrowRightLine aria-hidden="true" /></Link>
            <a href={`mailto:${site.email}`} className="btn btn--outline-light">{a.cta.touch}</a>
          </div>
        </div>
      </section>
    </div>
  )
}
