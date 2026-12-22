import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { site } from '../content/site'
import { useLang } from '../i18n'
import { usePageMeta } from '../hooks/usePageMeta'
import './Legal.css'

// Privacy policy and terms as a plain document: the legal pages on the left, the
// text in the middle, and a contents list on the right that follows your place.
const lead = (text) => {
  const i = text.indexOf(': ')
  return i > 0 && i < 48 ? <><b>{text.slice(0, i + 1)}</b> {text.slice(i + 2)}</> : text
}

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
    }, { rootMargin: '-25% 0px -60% 0px' })
    els.forEach(el => io.observe(el))
    return () => io.disconnect()
  }, [page])

  return (
    <section className="legaldoc">
      <div className="container legaldoc__grid">
        <nav className="legaldoc__side" aria-label={t.nav.legal}>
          <p className="legaldoc__side-title">{t.nav.legal}</p>
          <ul>
            {['privacy', 'terms'].map(d => (
              <li key={d}><Link to={`/${d}`} aria-current={d === doc ? 'page' : undefined}>{t[d].title}</Link></li>
            ))}
          </ul>
        </nav>

        <article className="legaldoc__body">
          <h1>{page.title}</h1>
          <p className="legaldoc__updated">{page.updated}</p>

          <div className="legaldoc__short">
            <p><b>{page.summaryTitle}</b></p>
            <ul>{page.summary.map(x => <li key={x}>{x}</li>)}</ul>
          </div>

          {page.sections.map((s, i) => (
            <section key={s.id} id={s.id} aria-labelledby={`${s.id}-h`}>
              <h2 id={`${s.id}-h`}>{i + 1}. {s.h}</h2>
              {s.p && <p>{s.p}</p>}
              {s.list && <ul>{s.list.map(x => <li key={x}>{lead(x)}</li>)}</ul>}
            </section>
          ))}

          <p className="legaldoc__contact">
            {page.contact} <a href={`mailto:${site.email}`} dir="ltr">{site.email}</a>
          </p>
        </article>

        <nav className="legaldoc__toc" aria-label={page.contents}>
          <p className="legaldoc__side-title">{page.contents}</p>
          <ol>
            {page.sections.map((s, i) => (
              <li key={s.id}><a href={`#${s.id}`} aria-current={active === s.id ? 'true' : undefined}>{i + 1}. {s.h}</a></li>
            ))}
          </ol>
        </nav>
      </div>
    </section>
  )
}
