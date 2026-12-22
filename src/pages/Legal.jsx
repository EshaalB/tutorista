import { site } from '../content/site'
import { useLang } from '../i18n'
import { usePageMeta } from '../hooks/usePageMeta'
import PageHero from '../components/PageHero'

// Privacy policy and terms share one layout; `doc` picks the copy.
export default function Legal({ doc }) {
  const { t } = useLang()
  const page = t[doc]
  usePageMeta(t.meta[doc])

  return (
    <>
    <PageHero title={page.title} lead={page.updated} compact />
    <section className="section">
      <div className="container legal">
        {page.sections.map(s => (
          <section key={s.h} className="legal__block">
            <h2 className="t-sub">{s.h}</h2>
            <p>{s.p}</p>
          </section>
        ))}
        <p className="legal__contact">
          {page.contact} <a href={`mailto:${site.email}`} dir="ltr">{site.email}</a>
        </p>
      </div>
    </section>
    </>
  )
}
