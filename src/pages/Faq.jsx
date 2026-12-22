import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { RiArrowRightLine } from 'react-icons/ri'
import Accordion from '../components/Accordion'
import { site } from '../content/site'
import { useLang } from '../i18n'
import { usePageMeta, useJsonLd, faqLd } from '../hooks/usePageMeta'
import './Faq.css'

// Every question in one place, grouped by topic. The topics sit on the side and
// follow your place; on phones they become a row of chips above the answers.
export default function Faq() {
  const { t } = useLang()
  const page = t.faqPage
  usePageMeta(t.meta.faq)
  useJsonLd('faq', faqLd(page.groups.flatMap(g => g.items)))
  const [active, setActive] = useState(page.groups[0].id)

  useEffect(() => {
    const els = page.groups.map(g => document.getElementById(g.id)).filter(Boolean)
    const io = new IntersectionObserver((entries) => {
      const hit = entries.filter(e => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0]
      if (hit) setActive(hit.target.id)
    }, { rootMargin: '-25% 0px -60% 0px' })
    els.forEach(el => io.observe(el))
    return () => io.disconnect()
  }, [page])

  return (
    <section className="faqpage">
      <div className="container faqpage__grid">
        <header className="faqpage__head">
          <h1>{page.title}</h1>
          <p>{page.lead}</p>
        </header>

        <nav className="faqpage__topics" aria-label={page.topics}>
          <p className="faqpage__topics-title">{page.topics}</p>
          <ul>
            {page.groups.map(g => (
              <li key={g.id}><a href={`#${g.id}`} aria-current={g.id === active ? 'true' : undefined}>{g.h}</a></li>
            ))}
          </ul>
        </nav>

        <div className="faqpage__body">
          {page.groups.map((g, i) => (
            <section key={g.id} id={g.id} className="faqpage__group" aria-labelledby={`${g.id}-h`}>
              <h2 id={`${g.id}-h`}>{g.h}</h2>
              <Accordion items={g.items} marker defaultOpen={i === 0 ? 0 : null} />
            </section>
          ))}

          <aside className="faqpage__more">
            <div>
              <h2>{page.more.title}</h2>
              <p>{page.more.body}</p>
            </div>
            <div className="faqpage__more-actions">
              <Link to="/contact" className="btn btn--light">{page.more.cta} <RiArrowRightLine aria-hidden="true" /></Link>
              <a href={`mailto:${site.email}`} className="faqpage__mail" dir="ltr">{site.email}</a>
            </div>
          </aside>
        </div>
      </div>
    </section>
  )
}
