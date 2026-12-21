import { Link } from 'react-router-dom'
import { RiArrowRightLine, RiCheckLine } from 'react-icons/ri'
import { PhotoTile } from '../components/Motifs'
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
      <section className="plans-hero">
        <div className="container plans-hero__grid">
          <div>
            <p className="kicker">{p.kicker}</p>
            <h1 className="t-display">
              {p.titleA} {p.titleB}
            </h1>
            <p className="t-lead plans-hero__lead">{p.lead}</p>
          </div>
          <PhotoTile src="/img/pk-classroom.webp" frame="page" alt={p.image} size={800} small={480} sizes="(max-width: 960px) 90vw, 420px" className="plans-hero__image" />
        </div>
      </section>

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
                      <button type="button" onClick={() => auth.open('signup', { plan: plan.id })} className={`btn ${plan.id === 'monthly' ? 'btn--primary' : 'btn--ghost'} btn--block`}>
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

      <section className="section section--cream included">
        <div className="container included__grid">
          <h2 className="t-title">{p.included.title}</h2>
          <ul className="included__list">
            {p.included.points.map((pt, i) => (
              <li key={pt}><span aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>{pt}</li>
            ))}
          </ul>
          <div className="included__tutor">
            <h3 className="t-sub">{p.tutors.title}</h3>
            <p>{p.tutors.body}</p>
            <Link to={requestLink({ role: 'tutor' })} className="link-arrow">{p.tutors.cta} <RiArrowRightLine aria-hidden="true" /></Link>
          </div>
        </div>
      </section>
    </div>
  )
}
