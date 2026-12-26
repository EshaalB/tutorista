import './LessonProof.css'

// An original question written for this site, not taken from a real past paper. The
// paper stays in English in both languages, as O Level papers are; the tutor's notes
// and everything around it are translated.
const parts = [
  { id: 'a', ask: 'Calculate the acceleration of the car.', work: ['a = v ÷ t = 20 ÷ 8.0', 'a = 2.5 m/s²'], got: 2, of: 2 },
  { id: 'b', ask: 'Calculate the resultant force on the car.', work: ['F = m × a = 900 × 2.5', 'F = 2250'], got: 1, of: 2 },
  { id: 'c', ask: 'Explain why the driving force must be larger than this.', work: ['Because the car is heavy.'], got: 0, of: 1 },
]
const total = [parts.reduce((n, p) => n + p.got, 0), parts.reduce((n, p) => n + p.of, 0)]

// one pen stroke per mark: a tick for each one earned, a cross when there are none
function Pen({ got }) {
  const strokes = got ? Array(got).fill('M3 13l6 7L21 4') : ['M5 5l14 14M19 5L5 19']
  return strokes.map((d, i) => (
    <svg key={i} className="pen" viewBox="0 0 24 24" aria-hidden="true" style={{ '--s': i }}><path d={d} pathLength="1" /></svg>
  ))
}

export default function LessonProof({ data }) {
  const marks = (got, of) => data.marks.replace('{got}', got).replace('{of}', of)
  const n = data.note
  return (
    <section className="section proof" aria-labelledby="proof-title">
      <div className="container">
        <header className="proof__head" data-reveal>
          <h2 id="proof-title" className="sec-title">{data.title}</h2>
          <p>{data.lead}</p>
        </header>

        <div className="proof__grid">
          <figure className="paper" data-reveal aria-label={data.paperLabel}>
            <div dir="ltr" lang="en" className="paper__top">
              <span>O Level Physics</span><span>Name: <em>Hassan</em></span>
            </div>
            <p dir="ltr" lang="en" className="paper__q"><b>3</b> A car of mass 900 kg speeds up from rest to 20 m/s in 8.0 s.</p>
            <ol dir="ltr" className="paper__parts">
              {parts.map((p, i) => (
                <li key={p.id} style={{ '--i': i }}>
                  <p lang="en" className="paper__ask"><span>({p.id})</span> {p.ask} <b>[{p.of}]</b></p>
                  <div className="paper__answer">
                    <p lang="en" className="paper__work">{p.work.map(w => <span key={w}>{w}</span>)}</p>
                    <p className="paper__mark"><Pen got={p.got} /><span className="sr-only">{marks(p.got, p.of)}</span></p>
                  </div>
                  <p className="paper__note" dir="auto">{data.comments[i]}</p>
                </li>
              ))}
            </ol>
            <p className="paper__total" dir="ltr">
              <span aria-hidden="true">{total[0]}<i>/</i>{total[1]}</span><span className="sr-only">{marks(...total)}</span>
              <svg viewBox="0 0 100 64" preserveAspectRatio="none" aria-hidden="true"><path pathLength="1" d="M60 5C28 1 5 14 5 33s22 27 47 26 43-12 43-29S74 6 44 8" /></svg>
            </p>
          </figure>

          <article className="pnote" data-reveal style={{ '--i': 1 }} aria-labelledby="pnote-title">
            <div className="pnote__from">
              <img src="/img/tutor-ayesha-400.webp" alt="" width="48" height="48" loading="lazy" />
              <p><strong><bdi>Ayesha Malik</bdi></strong><span>{n.sent}</span></p>
            </div>
            <h3 id="pnote-title">{n.title}</h3>
            <dl>
              {n.rows.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
            </dl>
            <div className="pnote__scores">
              <p>{n.scores}</p>
              <ol>
                {n.weeks.map(([w, s]) => <li key={w}><strong dir="ltr">{s}</strong><span>{w}</span></li>)}
              </ol>
            </div>
          </article>
        </div>
        <p className="proof__note">{data.example}</p>
      </div>
    </section>
  )
}
