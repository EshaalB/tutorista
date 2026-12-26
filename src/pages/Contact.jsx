import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { RiArrowRightLine, RiMailSendLine } from 'react-icons/ri'
import { site, catalog, subjectInfo } from '../content/site'
import { useLang } from '../i18n'
import { usePageMeta } from '../hooks/usePageMeta'
import { useFakeSubmit } from '../hooks/useFakeSubmit'
import { srcSet } from '../lib/img'
import './Contact.css'

// Remount when the query changes so menu links can re-prefill an open form.
export default function ContactRoute() {
  const [params] = useSearchParams()
  return <Contact key={params.toString()} params={params} />
}

function Field({ id, label, optional, children, ...input }) {
  return (
    <div className="field">
      <label htmlFor={id}>{label} {optional && <span>{optional}</span>}</label>
      {children ?? <input id={id} name={id} {...input} />}
    </div>
  )
}

// One short form. ponytail: concept site, so submitting only shows the thank-you;
// post the FormData from handleSubmit when there is a backend.
function Contact({ params }) {
  const { t } = useLang()
  const c = t.contact
  const [kind, setKind] = useState(params.get('role') === 'tutor' ? 'tutor' : 'learner')
  const [sent, setSent] = useState(false)
  const [state, send] = useFakeSubmit()
  const tutor = kind === 'tutor'
  const img = tutor ? '/img/join-tutor.webp' : '/img/join-student.webp'
  const level = params.get('level')

  usePageMeta({ title: tutor ? t.meta.contact.tutorTitle : t.meta.contact.title, desc: t.meta.contact.desc })

  const handleSubmit = (e) => { e.preventDefault(); send(() => setSent(true)) }

  return (
    <section className="contact">
      <img className="contact__photo" src={img} srcSet={srcSet(img)} sizes="50vw" alt="" />
      <div className="contact__panel">
        {sent ? (
          <div className="contact__sent" role="status">
            <RiMailSendLine aria-hidden="true" />
            <h1>{c.sent.title}</h1>
            <p>{c.sent.body}</p>
            <button type="button" className="btn btn--ghost" onClick={() => setSent(false)}>{c.sent.again}</button>
          </div>
        ) : (
          <>
            <h1>{c.title[kind]}</h1>
            <div className="contact__switch" role="group" aria-label={c.who}>
              {['learner', 'tutor'].map(k => (
                <button key={k} type="button" aria-pressed={kind === k} onClick={() => setKind(k)}>{c.switch[k]}</button>
              ))}
            </div>
            <form onSubmit={handleSubmit}>
              <Field id="name" label={c.labels.name} autoComplete="name" required />
              <Field id="email" label={c.labels.email} type="email" autoComplete="email" dir="ltr" required />
              {tutor ? (
                <>
                  <Field id="teaches" label={c.labels.teaches} required />
                  <Field id="qualifications" label={c.labels.qualifications} required />
                </>
              ) : (
                <>
                  <Field id="level" label={c.labels.level}>
                    <select id="level" name="level" defaultValue={catalog.some(x => x.id === level) ? level : ''} required>
                      <option value="" disabled>{c.labels.levelPlaceholder}</option>
                      {catalog.map(x => <option key={x.id} value={x.id}>{t.levels[x.id].label}</option>)}
                      <option value="university">{t.levels.university}</option>
                      <option value="other">{t.levels.other}</option>
                    </select>
                  </Field>
                  <Field id="subject" label={c.labels.subject} list="subject-list" defaultValue={params.get('subject') || ''} required />
                  <datalist id="subject-list">{Object.keys(subjectInfo).map(s => <option key={s} value={s} />)}</datalist>
                </>
              )}
              <Field id="message" label={c.labels.anything} optional={c.labels.optional}>
                <textarea id="message" name="message" rows="3" />
              </Field>
              <button type="submit" className="btn btn--primary" data-state={state === 'idle' ? undefined : state} aria-busy={state === 'busy'}>
                {c.submit[kind]} <RiArrowRightLine aria-hidden="true" />
              </button>
            </form>
            <p className="contact__or">{c.or} <a href={`mailto:${site.email}`} dir="ltr">{site.email}</a></p>
          </>
        )}
      </div>
    </section>
  )
}
