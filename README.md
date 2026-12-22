# Tutorista

Marketing website for Tutorista, an online one-to-one tutoring service in Pakistan. Parents and students request a tutor, see what lessons cost before they start, and pay per lesson. Tutors can apply through the same site. Every page is available in English and Urdu.

## Stack

| | |
| --- | --- |
| Framework | React 19, React Router 7 |
| Build | Vite 7 |
| Motion | CSS transitions, Lenis (smooth scroll) |
| Icons | react-icons (Remix Icon set) |
| Hosting | Vercel, with a single-page rewrite in `vercel.json` |

## Getting started

Requires Node.js 20.19 or later.

```bash
npm install
npm run dev       # local server at http://localhost:5173
npm run build     # production build in dist/
npm run preview   # serve the production build locally
npm run lint
```

## Pages

| Route | Page |
| --- | --- |
| `/` | Home |
| `/services` | How it works |
| `/plans` | Plans and fees |
| `/about` | About and founders |
| `/contact` | Request a tutor, or apply to teach |
| `/login`, `/signup` | Account dialog (front end only for now) |
| `/privacy`, `/terms` | Legal |

## Project structure

```
src/
  pages/        One component and stylesheet per route
  components/   Navbar, Footer, Preloader, Accordion, search dialog, accessibility panel and other shared pieces
  auth/         Sign-in and sign-up dialog with form validation
  i18n/         All page copy: en.js and ur.js (missing Urdu keys fall back to English)
  a11y/         Reading preferences: text size, contrast, simpler font, underlined links, reduced motion
  motion/       Smooth scrolling
  content/      Business details in one place: contact info, social links, subjects, exam boards
  index.css     Design tokens (colour, type, spacing, radius) and shared primitives
public/
  fonts/        Self-hosted Newsreader, Schibsted Grotesk and Gulzar (Urdu)
  img/, founders/  WebP images, each with a smaller -s variant for srcset
  video/        Short muted background loops with poster frames
  logos/        Exam board and university logos
```

## Editing content

- Text on any page lives in `src/i18n/en.js` and `src/i18n/ur.js`. Change both when you change one.
- Phone, WhatsApp, email and social links live in `src/content/site.js`. A value set to `null` hides the matching button or link until it is filled in.
- WhatsApp and social links are placeholders and must be replaced before launch.

## Accessibility

The site targets WCAG 2.2 AA. It respects the visitor's reduced-motion and colour-scheme settings, works at 320 px wide and at 200% zoom, and every control can be reached by keyboard. The accessibility panel lets visitors enlarge text, raise contrast, switch to a simpler font, underline links and turn off motion.

## Assets and licences

| Asset | Source | Licence |
| --- | --- | --- |
| Satoshi | Indian Type Foundry, via Fontshare | ITF Free Font License (see `public/fonts/LICENSE-satoshi.txt`) |
| Figtree, Gulzar | Google Fonts | SIL Open Font License 1.1 (see `public/fonts/OFL-figtree.txt`) |
| Photography: hero, tutors, how-it-works steps | Pexels | Pexels License |
| Other photography | Unsplash | Unsplash License |
| Exam board and university logos | The institutions' public logo files | Trademarks of their owners, used only to name the exams students prepare for. Tutorista is not affiliated with them. |
| Logo and founder photos | Tutorista | All rights reserved |

## Deployment

The site is hosted on Vercel. The build command is `npm run build` and the output folder is `dist`.
