import { Link } from 'react-router-dom'
import { site, requestLink } from '../content/site'
import { useLang } from '../i18n'
import { useMotionAllowed } from '../a11y'
import './Footer.css'

const socialNames = { instagram: 'Instagram', facebook: 'Facebook', linkedin: 'LinkedIn' }

// After Premotio: a short line and the email on the left, three link columns on the
// right, then the logo tile beside a wordmark as wide as the page.
export default function Footer() {
  const { t } = useLang()
  const motionOk = useMotionAllowed()
  const f = t.footer
  const L = f.links
  const g = f.groups
  const socials = Object.entries(site.social).filter(([, url]) => url)
  const toTop = () => window.scrollTo({ top: 0, behavior: motionOk ? 'smooth' : 'auto' })

  const cols = [
    { id: 'nav', items: [
      <Link key="request" to={requestLink()}>{L.request}</Link>,
      <Link key="plans" to="/plans">{L.plans}</Link>,
      <Link key="faq" to="/plans#faq">{L.faq}</Link>,
      <Link key="about" to="/about">{L.about}</Link>,
      <Link key="teach" to={requestLink({ role: 'tutor' })}>{L.teach}</Link>,
    ] },
    { id: 'socials', items: [
      ...socials.map(([name, url]) => <a key={name} href={url} target="_blank" rel="noreferrer">{socialNames[name]}</a>),
      site.whatsapp && <a key="wa" href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noreferrer">WhatsApp</a>,
    ].filter(Boolean) },
    { id: 'legal', items: [
      <Link key="privacy" to="/privacy">{L.privacy}</Link>,
      <Link key="terms" to="/terms">{L.terms}</Link>,
    ] },
  ]

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__top">
          <div>
            <p className="footer__headline">{f.headline[0]}<br />{f.headline[1]}</p>
            <a className="footer__mail" href={`mailto:${site.email}`} dir="ltr">{site.email}</a>
          </div>
          <div className="footer__cols">
            {cols.map(c => (
              <div key={c.id}>
                <h2 className="footer__label">{g[c.id]}</h2>
                <ul>{c.items.map((item, i) => <li key={i}>{item}</li>)}</ul>
              </div>
            ))}
          </div>
        </div>

        <div className="footer__mark" aria-hidden="true" dir="ltr">
          <span className="footer__tile"><img src="/brand/logo.webp" alt="" width="271" height="182" loading="lazy" /></span>
          <span className="footer__word">tutorista</span>
        </div>

        <div className="footer__bottom">
          <span>© {new Date().getFullYear()} Tutorista</span>
          <span>{f.made}</span>
          <button type="button" onClick={toTop}>{f.top} ↑</button>
        </div>
      </div>
    </footer>
  )
}
