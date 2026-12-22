import { BrowserRouter, Routes, Route, Link, Navigate, useLocation, useSearchParams } from 'react-router-dom'
import { useEffect, lazy, Suspense } from 'react'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import FloatingDock from './components/FloatingDock'
import Home from './pages/Home'

// Home ships in the first bundle; every other page loads when it is first opened.
const About = lazy(() => import('./pages/About'))
const Contact = lazy(() => import('./pages/Contact'))
const Legal = lazy(() => import('./pages/Legal'))
const Plans = lazy(() => import('./pages/Plans'))
const Faq = lazy(() => import('./pages/Faq'))
const Subjects = lazy(() => import('./pages/Subjects'))
const Tutors = lazy(() => import('./pages/Tutors'))
import AuthProvider from './auth/AuthModal'
import { useAuthModal } from './auth'
import Preloader from './components/Preloader'
import { useReveal } from './hooks/useReveal'
import PageHero from './components/PageHero'
import SmoothScroll from './motion/SmoothScroll'
import LanguageProvider from './i18n/LanguageProvider'
import PreferencesProvider from './a11y/PreferencesProvider'
import { usePreferences } from './a11y'
import { useLang } from './i18n'
import { usePageMeta } from './hooks/usePageMeta'

function ScrollToTop() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView()
    else window.scrollTo(0, 0)
  }, [pathname, hash])
  return null
}

// Old /login and /signup links open the account dialog over the home page.
function OpenAuth({ mode }) {
  const { open } = useAuthModal()
  const [params] = useSearchParams()
  useEffect(() => { open(mode, { plan: params.get('plan') }) }, [open, mode, params])
  return <Navigate to="/" replace />
}

function NotFound() {
  const { t } = useLang()
  usePageMeta(t.meta.notFound)
  return (
    <PageHero title={t.notFound.title} lead={t.notFound.body} img="/img/hero.webp">
      <div className="band__actions">
        <Link to="/" className="btn btn--light">{t.notFound.home}</Link>
        <Link to="/contact" className="btn btn--outline-light">{t.notFound.request}</Link>
      </div>
    </PageHero>
  )
}

// Pages remount when the language or Lite mode changes, so every page starts
// from a clean state in the new language or motion setting.
function Pages() {
  useReveal()
  const { lang } = useLang()
  const { prefs } = usePreferences()
  return (
    <main id="main" tabIndex={-1} key={`${lang}-${prefs.motion}`}>
      <Suspense fallback={<div className="page-loading" />}>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/services" element={<Navigate to="/plans" replace />} />
        <Route path="/plans" element={<Plans />} />
        <Route path="/faq" element={<Faq />} />
        <Route path="/subjects" element={<Subjects />} />
        <Route path="/tutors" element={<Tutors />} />
        <Route path="/about" element={<About />} />
        <Route path="/login" element={<OpenAuth mode="login" />} />
        <Route path="/signup" element={<OpenAuth mode="signup" />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/privacy" element={<Legal key="privacy" doc="privacy" />} />
        <Route path="/terms" element={<Legal key="terms" doc="terms" />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      </Suspense>
    </main>
  )
}

function SkipLink() {
  const { lang } = useLang()
  return <a href="#main" className="skip-link">{lang === 'ur' ? 'مواد پر جائیں' : 'Skip to content'}</a>
}

export default function App() {
  return (
    <LanguageProvider>
      <PreferencesProvider>
        <BrowserRouter>
          <AuthProvider>
          <Preloader />
          <SmoothScroll />
          <ScrollToTop />
          <SkipLink />
          <Navbar />
          <Pages />
          <Footer />
          <FloatingDock />
          </AuthProvider>
        </BrowserRouter>
      </PreferencesProvider>
    </LanguageProvider>
  )
}
