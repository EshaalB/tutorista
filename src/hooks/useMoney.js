import { usePreferences } from '../a11y'

// Prices are set in rupees. Visitors abroad can see rough equivalents; the rates are
// fixed estimates for the concept build and the rupee amount is what gets charged.
export const currencies = [
  { id: 'PKR', label: 'Rs', rate: 1 },
  { id: 'USD', label: '$', rate: 1 / 280 },
  { id: 'GBP', label: '£', rate: 1 / 355 },
  { id: 'AED', label: 'AED ', rate: 1 / 76 },
]

export function useMoney() {
  const { prefs } = usePreferences()
  const cur = currencies.find(c => c.id === prefs.currency) ?? currencies[0]
  return (text) => {
    if (cur.id === 'PKR') return text
    return String(text).replace(/Rs\s?([\d,]+)|([\d,]+)\s?روپے/g, (_, a, b) => {
      const v = Number((a ?? b).replace(/,/g, '')) * cur.rate
      if (!v) return `${cur.label}0`
      const r = v < 20 ? Math.round(v * 2) / 2 : Math.round(v)
      return `≈ ${cur.label}${r.toLocaleString('en')}`
    })
  }
}
