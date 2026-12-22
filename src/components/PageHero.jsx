import './PageHero.css'
import { srcSet } from '../lib/img'

// The homepage hero, cut down for inner pages: the same slate band, a photo on the end
// side that fades into it, a shade at the top for the nav, and the title with a softer
// second half. `compact` is for forms and legal pages.
export default function PageHero({ title, soft, lead, img, compact = false, children }) {
  return (
    <section className={`pagehero ${compact ? 'pagehero--compact' : ''}`}>
      {img && <div className="pagehero__media" aria-hidden="true"><img src={img} srcSet={srcSet(img)} sizes="100vw" alt="" fetchPriority="high" /></div>}
      <div className="container pagehero__inner">
        <h1 className="pagehero__title">{title}{soft && <> <span>{soft}</span></>}</h1>
        {lead && <p className="pagehero__lead">{lead}</p>}
        {children}
      </div>
    </section>
  )
}
