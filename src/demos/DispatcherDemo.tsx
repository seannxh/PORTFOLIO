import { useState } from 'react'

const steps = [
  { title: 'Looked up the price', detail: 'Toilet repair, $190 to $315' },
  { title: 'Found open plumbers', detail: '3 free on Thursday' },
]

// The agent can only hold a visit. The homeowner's tap is what books it.
export default function DispatcherDemo() {
  const [booked, setBooked] = useState(false)

  return (
    <div className="card">
      <p className="bubble">My toilet won't stop running</p>
      <ol className="steps">
        {steps.map((step) => (
          <li key={step.title}>
            <b>{step.title}</b>
            <small>{step.detail}</small>
          </li>
        ))}
        <li className={booked ? undefined : 'waiting'}>
          <b>{booked ? 'Visit booked' : 'Holding a visit'}</b>
          <small>{booked ? 'Thursday at 10:00 AM' : 'Thursday at 10:00 AM, waiting for you'}</small>
        </li>
      </ol>
      <p className="total" aria-live="polite">
        <span>{booked ? 'You confirmed it, so the server booked it.' : "The agent can't book this. Only you can."}</span>
        <button type="button" onClick={() => setBooked(!booked)}>{booked ? 'Undo' : 'Confirm'}</button>
      </p>
    </div>
  )
}
