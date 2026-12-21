import { useId, useRef, useState } from 'react'
import './Tabs.css'

// Accessible tabs (W3C APG, automatic activation): arrow keys move and select,
// Home and End jump to the ends. `renderPanel(index)` draws the active panel.
export default function Tabs({ label, tabs, renderPanel, className = '', vertical = false }) {
  const [active, setActive] = useState(0)
  const base = useId()
  const list = useRef(null)

  const select = (i) => {
    const n = (i + tabs.length) % tabs.length
    setActive(n)
    list.current?.querySelectorAll('[role="tab"]')[n]?.focus()
  }

  const onKeyDown = (e) => {
    const rtl = getComputedStyle(e.currentTarget).direction === 'rtl'
    const next = vertical ? 'ArrowDown' : rtl ? 'ArrowLeft' : 'ArrowRight'
    const prev = vertical ? 'ArrowUp' : rtl ? 'ArrowRight' : 'ArrowLeft'
    const moves = { [next]: active + 1, [prev]: active - 1, Home: 0, End: tabs.length - 1 }
    if (e.key in moves) { e.preventDefault(); select(moves[e.key]) }
  }

  return (
    <div className={`tabs ${vertical ? 'tabs--vertical' : ''} ${className}`}>
      <div ref={list} role="tablist" aria-label={label} aria-orientation={vertical ? 'vertical' : 'horizontal'} className="tabs__list" onKeyDown={onKeyDown}>
        {tabs.map((tab, i) => (
          <button
            key={tab.id}
            type="button"
            role="tab"
            id={`${base}-tab-${i}`}
            aria-selected={i === active}
            aria-controls={`${base}-panel`}
            tabIndex={i === active ? 0 : -1}
            className="tabs__tab"
            onClick={() => setActive(i)}
          >
            {tab.label}
          </button>
        ))}
      </div>
      <div role="tabpanel" id={`${base}-panel`} aria-labelledby={`${base}-tab-${active}`} className="tabs__panel" key={active} tabIndex={0}>
        {renderPanel(active)}
      </div>
    </div>
  )
}
