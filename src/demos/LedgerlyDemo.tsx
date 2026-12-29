import { useState } from 'react'

const drafts = [
  { name: 'Coffee', category: 'Food', amount: 4 },
  { name: 'Lunch', category: 'Food', amount: 12.5 },
]

// Shows the rule the real app follows: a draft counts only after you save it.
export default function LedgerlyDemo() {
  const [saved, setSaved] = useState<string[]>([])

  const toggle = (name: string) =>
    setSaved(saved.includes(name) ? saved.filter((n) => n !== name) : [...saved, name])

  const total = drafts
    .filter((draft) => saved.includes(draft.name))
    .reduce((sum, draft) => sum + draft.amount, 0)

  return (
    <div className="card">
      <p className="bubble">coffee 4 and lunch 12.50</p>
      <p>I drafted 2 expenses. Save the ones that look right.</p>
      <ul className="rows">
        {drafts.map((draft) => (
          <li key={draft.name}>
            <span>
              <b>{draft.name}</b>
              <small>{draft.category}</small>
            </span>
            <span className="amount">${draft.amount.toFixed(2)}</span>
            <button type="button" onClick={() => toggle(draft.name)} aria-label={`${saved.includes(draft.name) ? 'Undo' : 'Save'} ${draft.name}`}>
              {saved.includes(draft.name) ? 'Undo' : 'Save'}
            </button>
          </li>
        ))}
      </ul>
      <p className="total" aria-live="polite">
        <span>Added to this month</span>
        <b>${total.toFixed(2)}</b>
      </p>
    </div>
  )
}
