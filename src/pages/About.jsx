import { Link } from 'react-router-dom'
import { RiArrowRightLine } from 'react-icons/ri'
import { PhotoTile } from '../components/Motifs'
import TeamShowcase from '../components/TeamShowcase'
import { requestLink } from '../content/site'
import { useLang } from '../i18n'
import { usePageMeta } from '../hooks/usePageMeta'
import './About.css'

export default function About() {
  const { t } = useLang()
  const a = t.about
  usePageMeta(t.meta.about)

  return (
    <div>
      <section className="about-hero">
        <div className="container">
          <h1 className="t-display about-hero__title">
            {a.hero.titleA} {a.hero.titleB}
          </h1>
          <div className="about-hero__cols">
            <p className="t-lead">{a.hero.p1}</p>
            <p className="t-lead">{a.hero.p2}</p>
          </div>
        </div>
      </section>

      <section className="section section--cream story">
        <div className="container story__grid">
          <PhotoTile src="/img/pk-classroom.webp" frame="page" alt={a.story.alt} size={800} small={480} sizes="(max-width: 960px) 90vw, 480px" className="story__media" />
          <div>
            <h2 className="t-title">{a.story.title}</h2>
            <p className="t-lead story__body">{a.story.body}</p>
          </div>
        </div>
      </section>

      <section className="section principles">
        <div className="container principles__grid">
          <h2 className="t-title principles__title">{a.principles.title}</h2>
          <ol className="principles__list">
            {a.principles.items.map(p => (
              <li key={p.title}>
                <h3 className="t-sub">{p.title}</h3>
                <p>{p.desc}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <TeamShowcase />

      <section className="section about-cta">
        <div className="container about-cta__inner">
          <h2 className="t-title">{a.cta.title}</h2>
          <p className="t-lead">{a.cta.lead}</p>
          <div className="about-cta__actions">
            <Link to={requestLink({ role: 'tutor' })} className="btn btn--primary">{a.cta.teach} <RiArrowRightLine aria-hidden="true" /></Link>
            <Link to={requestLink({ role: 'other' })} className="btn btn--ghost">{a.cta.touch}</Link>
          </div>
        </div>
      </section>
    </div>
  )
}
