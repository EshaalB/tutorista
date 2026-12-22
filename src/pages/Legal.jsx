import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { RiCheckLine, RiMailLine, RiArrowRightLine } from 'react-icons/ri'
import { site } from '../content/site'
import { useLang } from '../i18n'
import { usePageMeta } from '../hooks/usePageMeta'
import PageHero from '../components/PageHero'
import './Legal.css'

// Privacy policy and terms share one layout: a short "in short" card, a sticky
// contents list that follows your place, numbered sections, and a way to ask.
export default function Legal({ doc }) {
  const { t } = useLang()
  const page = t[doc]
  usePageMeta(t.meta[doc])
  const [active, setActive] = useState(page.sections[0].id)

  useEffect(() => {
    const els = page.sections.map(s => document.getElementById(s.id)).filter(Boolean)
    const io = new IntersectionObserver((entries) => {
      const hit = entries.filter(e => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0]
      if (hit) setActive(hit.target.id)
    }, { rootMargin: '-30% 0px -55% 0px' })
    els.forEach(el => io.observe(el))
    return () => io.disconnect()
  }, [page])

  // keep the active pill in view when the contents are a swipeable row
  useEffect(() => {
    document.querySelector(`.legalpage__toc a[href="#${active}"]`)?.scrollIntoView({ block: 'nearest', inline: 'center' })
  }, [active])

  return (
    <>
      <PageHero title={page.title} lead={page.updated} compact />
      <section className="section legalpage">
        <div className="container legalpage__grid">
          <nav className="legalpage__toc" aria-label={page.contents}>
            <p className="legalpage__toc-title">{page.contents}</p>
            <ol>
              {page.sections.map((s, i) => (
                <li key={s.id}>
                  <a href={`#${s.id}`} aria-current={active === s.id ? 'true' : undefined}>
                    <span dir="ltr">{String(i + 1).padStart(2, '0')}</span>{s.h}
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          <div className="legalpage__body">
            <aside className="legalpage__summary" aria-label={page.summaryTitle}>
              <h2>{page.summaryTitle}</h2>
              <ul>
                {page.summary.map(x => <li key={x}><RiCheckLine aria-hidden="true" />{x}</li>)}
              </ul>
            </aside>

            <div className="legalpage__doc">
              {page.sections.map((s, i) => (
                <section key={s.id} id={s.id} className="legalpage__sec" aria-labelledby={`${s.id}-h`}>
                  <span className="legalpage__num" aria-hidden="true" dir="ltr">{String(i + 1).padStart(2, '0')}</span>
                  <div>
                    <h2 id={`${s.id}-h`}>{s.h}</h2>
                    {s.p && <p>{s.p}</p>}
                    {s.list && <ul>{s.list.map(x => <li key={x}>{x}</li>)}</ul>}
                  </div>
                </section>
              ))}
            </div>

            <div className="legalpage__ask">
              <p>{page.contact}</p>
              <div className="legalpage__ask-actions">
                <a className="btn btn--light" href={`mailto:${site.email}`}><RiMailLine aria-hidden="true" /> {page.contactCta}</a>
                <Link className="btn btn--outline-light" to={page.other[1]}>{page.other[0]} <RiArrowRightLine aria-hidden="true" /></Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
