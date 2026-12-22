import { Link } from 'react-router-dom'
import { RiArrowRightLine, RiCheckLine } from 'react-icons/ri'
import PageHero from '../components/PageHero'
import Accordion from '../components/Accordion'
import { requestLink } from '../content/site'
import { useLang } from '../i18n'
import { useAuthModal } from '../auth'
import { usePageMeta } from '../hooks/usePageMeta'
import './Plans.css'

export default function Plans() {
  const { t } = useLang()
  const p = t.plans
  const auth = useAuthModal()
  usePageMeta(t.meta.plans)

  return (
    <div>
      <PageHero title={p.titleA} soft={p.titleB} lead={p.lead} img="/img/join-student.webp" />

      <section className="section plans">
        <div className="container">
          <div className="compare" role="region" aria-label={p.compare.caption} tabIndex={0}>
            <table className="compare__table">
              <caption className="sr-only">{p.compare.caption}</caption>
              <thead>
                <tr>
                  <th scope="col" className="compare__corner"><span className="sr-only">{p.compare.feature}</span></th>
                  {p.items.map(plan => (
                    <th key={plan.id} scope="col" className={`compare__plan ${plan.id === 'monthly' ? 'is-featured' : ''}`}>
                      <span className="compare__name">{plan.name}</span>
                      {plan.badge && <span className="compare__badge">{plan.badge}</span>}
                      <span className="compare__desc">{plan.desc}</span>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {p.compare.rows.map(row => (
                  <tr key={row.label}>
                    <th scope="row">{row.label}</th>
                    {row.values.map((v, i) => (
                      <td key={p.items[i].id} className={p.items[i].id === 'monthly' ? 'is-featured' : ''}>
                        {v === true ? <><RiCheckLine className="compare__yes" aria-hidden="true" /><span className="sr-only">{p.compare.yes}</span></>
                          : v === false ? <><span className="compare__no" aria-hidden="true">–</span><span className="sr-only">{p.compare.no}</span></>
                          : v}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr>
                  <th scope="row"><span className="sr-only">{p.compare.feature}</span></th>
                  {p.items.map(plan => (
                    <td key={plan.id} className={plan.id === 'monthly' ? 'is-featured' : ''}>
                      <p className="compare__price"><strong>{plan.price}</strong> <span>{plan.unit}</span></p>
                      <button type="button" onClick={() => auth.open('signup', { plan: plan.id })} className={`btn ${plan.id === 'monthly' ? 'btn--light' : 'btn--primary'} btn--block`}>
                        {plan.cta}
                      </button>
                    </td>
                  ))}
                </tr>
              </tfoot>
            </table>
          </div>
          <p className="t-small plans__note">{p.note}</p>
        </div>
      </section>

      <section className="section included">
        <div className="container included__grid">
          <h2 className="sec-title">{p.included.title}</h2>
          <ul className="included__list">
            {p.included.points.map(pt => (
              <li key={pt}><span aria-hidden="true"><RiCheckLine /></span>{pt}</li>
            ))}
          </ul>
          <div className="included__tutor">
            <h3>{p.tutors.title}</h3>
            <p>{p.tutors.body}</p>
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
