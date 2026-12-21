import { useState } from 'react'
import { useLang } from '../i18n'
import './TeamShowcase.css'

const team = [
  { id: 'eshaal', name: 'Eshaal Rehmatullah' },
  { id: 'asad', name: 'Asad Usman' },
  { id: 'ali', name: 'Ali Mahoon' },
  { id: 'eesha', name: 'Eesha Irfan' },
]

// The people, listed on the left; their four portraits sit together over a large "Our team"
// on the right. The one you point at, focus or tap stays in colour and the others go grey.
export default function TeamShowcase({ headingLevel = 'h2', children }) {
  const { t } = useLang()
  const data = t.about.team
  const [active, setActive] = useState(team[0].id)
  const Heading = headingLevel

  return (
    <section className="section tshow" aria-labelledby="team-title">
      <div className="container tshow__grid">
        <div className="tshow__side">
          <Heading id="team-title" className="t-title tshow__title">
            {data.titleA} <em>{data.titleEm}</em>
          </Heading>
          <ul className="tshow__list">
            {team.map(m => (
              <li key={m.id}>
                <button
                  type="button"
                  className={`tshow__person ${active === m.id ? 'is-active' : ''}`}
                  aria-pressed={active === m.id}
                  onPointerEnter={() => setActive(m.id)}
                  onFocus={() => setActive(m.id)}
                  onClick={() => setActive(m.id)}
                >
                  <span className="tshow__name" dir="ltr">{m.name}</span>
                  <span className="tshow__role">{data.members[m.id].role}</span>
                  <span className="tshow__focus">{data.members[m.id].focus}</span>
                </button>
              </li>
            ))}
          </ul>
          {children}
        </div>

        <div className="tshow__stage" aria-hidden="true">
          <p className="tshow__big"><span>{data.big[0]}</span><span>{data.big[1]}</span></p>
          <div className="tshow__photos">
            {team.map(m => (
              <figure
                key={m.id}
                className={`tshow__photo ${active === m.id ? 'is-active' : ''}`}
                onPointerEnter={() => setActive(m.id)}
              >
                <img src={`/founders/${m.id}.webp`} alt="" width="520" height="520" loading="lazy" />
                <figcaption dir="ltr">{m.name.split(' ')[0]}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
