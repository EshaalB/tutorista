import { Link } from 'react-router-dom'
import { RiArrowRightLine, RiCheckLine } from 'react-icons/ri'
import { srcSet } from '../lib/img'
import './CheckStack.css'

// The five checks as a file that builds up: each card slides over the last and leaves its
// heading showing, so by the end all five are ticked. After React Bits' Scroll Stack, but
// done with position: sticky alone, so nothing runs while you scroll.
export default function CheckStack({ data }) {
  return (
    <section className="section checks" aria-labelledby="checks-title">
      <div className="container checks__grid">
        <div className="checks__text">
          <h2 id="checks-title">{data.title}</h2>
          <p>{data.lead}</p>
          <Link to="/tutors" className="btn btn--primary">{data.cta} <RiArrowRightLine aria-hidden="true" /></Link>
          <p className="checks__note">{data.note}</p>
        </div>
        <ol className="checks__stack">
          {data.items.map((c, i) => (
            <li key={c.title} className="check" style={{ '--n': i }}>
              <h3 className="check__head"><i aria-hidden="true"><RiCheckLine /></i>{c.title}</h3>
              <div className="check__body">
                <p>{c.desc}</p>
                <p className="check__result">
                  <img src="/img/tutor-ayesha-400.webp" srcSet={srcSet('/img/tutor-ayesha.webp')} sizes="56px" alt="" width="56" height="56" loading="lazy" />
                  <span><bdi>Ayesha Malik</bdi><strong>{c.result}</strong></span>
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
