import { Link } from 'react-router-dom'
import { site, requestLink } from '../content/site'
import { useLang } from '../i18n'
import { useMotionAllowed } from '../a11y'
import './Footer.css'

const socialNames = { instagram: 'Instagram', facebook: 'Facebook', linkedin: 'LinkedIn' }

// Dark, typographic: labelled link groups across the top, the reason we exist on the
// left and a large wordmark set with solid blocks on the right.
export default function Footer() {
  const { t } = useLang()
  const motionOk = useMotionAllowed()
  const f = t.footer
  const L = f.links
  const g = f.groups
  const socials = Object.entries(site.social).filter(([, url]) => url)
  const toTop = () => window.scrollTo({ top: 0, behavior: motionOk ? 'smooth' : 'auto' })

  const groups = [
    { id: 'nav', items: [
      <button key="top" type="button" onClick={toTop}>{f.top}</button>,
      <Link key="plans" to="/plans">{L.plans}</Link>,
      <Link key="faq" to="/plans#faq">{L.faq}</Link>,
      <Link key="about" to="/about">{L.about}</Link>,
      <Link key="teach" to={requestLink({ role: 'tutor' })}>{L.teach}</Link>,
    ] },
    { id: 'socials', items: [
      ...socials.map(([name, url]) => <a key={name} href={url} target="_blank" rel="noreferrer">{socialNames[name]}</a>),
      site.whatsapp && <a key="wa" href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noreferrer">WhatsApp</a>,
    ].filter(Boolean) },
    { id: 'address', items: f.address.map(line => <span key={line}>{line}</span>) },
    { id: 'legal', items: [
      <Link key="privacy" to="/privacy">{L.privacy}</Link>,
      <Link key="terms" to="/terms">{L.terms}</Link>,
    ] },
    { id: 'contact', items: [
      <Link key="request" to="/contact">{L.request}</Link>,
      <a key="mail" href={`mailto:${site.email}`} dir="ltr">{site.email}</a>,
    ] },
  ]

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__groups">
          {groups.map(group => (
            <div key={group.id} className={`footer__group footer__group--${group.id}`}>
              <h2 className="footer__label">{g[group.id]}</h2>
              <ul>{group.items.map((item, i) => <li key={i}>{item}</li>)}</ul>
            </div>
          ))}
        </div>

        <div className="footer__bottom">
          <div className="footer__philosophy">
            <h2 className="footer__label">{f.philosophy}</h2>
            <p>{f.philosophyBody}</p>
          </div>
          <div className="footer__mark" aria-hidden="true">
            <div className="footer__row"><span className="footer__word">Tutorista</span><span className="footer__bar" /></div>
            <div className="footer__row"><span className="footer__bar" /></div>
            <div className="footer__row"><img src="/brand/logo-light.webp" alt="" width="271" height="182" loading="lazy" /><span className="footer__bar" /></div>
          </div>
        </div>

        <p className="footer__legal">© {new Date().getFullYear()} Tutorista™. {f.rights}</p>
      </div>
    </footer>
  )
}
