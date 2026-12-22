// Every photo in /public/img has 400px and 800px copies (and 1400px for the two
// full-bleed heroes), so phones download a fraction of the full file.
const big = { '/img/hero.webp': 2400, '/img/subjects-hero.webp': 2200 }

export function srcSet(src) {
  const base = src.replace(/\.webp$/, '')
  const full = big[src]
  return [`${base}-400.webp 400w`, `${base}-800.webp 800w`, full && `${base}-1400.webp 1400w`, `${src} ${full || 1200}w`].filter(Boolean).join(', ')
}
