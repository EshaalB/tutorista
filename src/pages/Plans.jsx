import { Link } from 'react-router-dom'
import { RiArrowRightLine, RiCheckLine } from 'react-icons/ri'
import { useMoney } from '../hooks/useMoney'
import PageHero from '../components/PageHero'
import Accordion from '../components/Accordion'
import { requestLink } from '../content/site'
import { useLang } from '../i18n'
import { useAuthModal } from '../auth'
import { usePageMeta, useJsonLd, faqLd } from '../hooks/usePageMeta'
import './Plans.css'

export default function Plans() {
  const money = useMoney()
  const { t } = useLang()
  const p = t.plans
  const auth = useAuthModal()
  usePageMeta(t.meta.plans)
  useJsonLd('faq', faqLd(t.how.faq.items))

  return (
    <div>
      <PageHero title={p.titleA} soft={p.titleB} lead={p.lead} img="/img/join-student.webp" />

      <section className="section plans">
        <div className="container">
          <ul className="plancards">
            {p.items.map((plan, i) => {
              const featured = plan.id === 'monthly'
              const points = p.compare.rows
                .map(row => ({ label: row.label, v: row.values[i] }))
                .filter(x => x.v !== false)
              return (
                <li key={plan.id} className={`plancard ${featured ? 'is-featured' : ''}`} data-reveal style={{ '--i': i }}>
                  <div className="plancard__head">
                    <h2>{plan.name}</h2>
                    {plan.badge && <span className="plancard__badge">{plan.badge}</span>}
                  </div>
                  <p className="plancard__desc">{plan.desc}</p>
                  <p className="plancard__price"><strong>{money(plan.price)}</strong> <span>{plan.unit}</span></p>
                  <ul className="plancard__points">
                    {points.map(x => (
                      <li key={x.label}><RiCheckLine aria-hidden="true" /><span>{x.v === true ? x.label : <><b>{x.label}:</b> {x.v}</>}</span></li>
                    ))}
                  </ul>
                  <button type="button" onClick={() => auth.open('signup', { plan: plan.id })} className={`btn ${featured ? 'btn--light' : 'btn--primary'} btn--block`}>
                    {plan.cta}
                  </button>
                </li>
              )
            })}
          </ul>
          <div className="plans__included">
            <h2>{p.included.title}</h2>
            <ul>{p.included.points.map(pt => <li key={pt}>{pt}</li>)}</ul>
          </div>
          <p className="plans__note">{p.note}</p>
          <div className="plans__tutor">
            <div>
              <h2>{p.tutors.title}</h2>
              <p>{p.tutors.body}</p>
            </div>
            <Link to={requestLink({ role: 'tutor' })} className="btn btn--light">{p.tutors.cta} <RiArrowRightLine aria-hidden="true" /></Link>
          </div>
        </div>
      </section>

      <section id="faq" className="section plans-faq">
        <div className="container plans-faq__grid">
          <div>
            <h2 className="sec-title">{t.how.faq.title}</h2>
            <p className="plans-faq__lead">{t.how.faq.lead} <Link to="/contact" className="link-arrow">{t.how.faq.link} <RiArrowRightLine aria-hidden="true" /></Link></p>
          </div>
          <Accordion items={t.how.faq.items} marker />
        </div>
      </section>
    </div>
  )
}
