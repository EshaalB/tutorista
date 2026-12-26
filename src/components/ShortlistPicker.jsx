import { useState } from 'react'
import { Link } from 'react-router-dom'
import { RiArrowRightLine, RiCheckLine, RiStarFill } from 'react-icons/ri'
import { requestLink, subjectName, tutorsFor } from '../content/site'
import { useLang } from '../i18n'
import { useMoney } from '../hooks/useMoney'
import './ShortlistPicker.css'

// The levels and subjects on offer here; each one has two example tutors.
const choices = {
  cambridge: ['Physics', 'Mathematics', 'Chemistry', 'Biology'],
  board: ['Physics', 'Mathematics', 'Chemistry', 'Biology'],
  entry: ['MDCAT', 'ECAT', 'NUST NET', 'SAT'],
}

// Pick a level and a subject and see who teaches it, with their degree and rate.
// Choosing a tutor opens the request form with both already filled in.
export default function ShortlistPicker({ data }) {
  const { t, lang } = useLang()
  const money = useMoney()
  const [level, setLevel] = useState('cambridge')
  const [subject, setSubject] = useState('Physics')
  const found = tutorsFor(level, subject).slice(0, 2)

  const pickLevel = (id) => {
    setLevel(id)
    if (!choices[id].includes(subject)) setSubject(choices[id][0])
  }

  return (
    <div className="picker" role="group" aria-label={data.label}>
      <div className="picker__levels" role="group" aria-label={data.level}>
        {Object.keys(choices).map(id => (
          <button key={id} type="button" aria-pressed={level === id} onClick={() => pickLevel(id)}>{t.levels[id].label}</button>
        ))}
      </div>
      <div className="picker__subjects" role="group" aria-label={data.subject}>
        {choices[level].map(s => (
          <button key={s} type="button" aria-pressed={subject === s} onClick={() => setSubject(s)}>{subjectName(s, lang)}</button>
        ))}
      </div>
      <p className="sr-only" role="status">{`${subjectName(subject, lang)}, ${t.levels[level].label}: ${found.map(x => x.name).join(', ')}`}</p>
      <ul className="picker__list" key={`${level}-${subject}`}>
        {found.map((x, i) => (
          <li key={x.id} style={{ '--i': i }}>
            <Link to={requestLink({ level, subject })} className="prow">
              <img src={x.pic.replace('.webp', '-400.webp')} alt="" width="52" height="52" />
              <span className="prow__who">
                <bdi className="prow__name">{x.name}</bdi>
                <span className="prow__cred">{x.cred[lang] ?? x.cred.en}</span>
                <span className="prow__checks"><i><RiCheckLine aria-hidden="true" /></i>{data.checks}</span>
              </span>
              <span className="prow__end">
                <span className="prow__rate"><bdi dir="ltr">{money(`Rs ${x.rate.toLocaleString('en')}`)}</bdi> <small>{data.perHour}</small></span>
                <span className="prow__star"><RiStarFill aria-hidden="true" />{x.rating.toFixed(1)}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
      <Link to="/subjects" className="picker__all">{data.all} <RiArrowRightLine aria-hidden="true" /></Link>
    </div>
  )
}
