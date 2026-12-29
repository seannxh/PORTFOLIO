import { useState } from 'react'

const TARGET = 100_000

// Same rule as the backend: an alert fires once when the price crosses, then stops watching.
export default function CryptoDemo() {
  const [price, setPrice] = useState(96_000)
  const [fired, setFired] = useState(false)

  const move = (next: number) => {
    setPrice(next)
    if (next > TARGET) setFired(true)
  }

  return (
    <div className="card">
      <p className="sentence">Tell me when bitcoin goes above $100,000</p>
      <label htmlFor="btc">
        Move the price
        <b className="price">${price.toLocaleString('en-US')}</b>
      </label>
      <input
        id="btc"
        type="range"
        min={90_000}
        max={110_000}
        step={500}
        value={price}
        onChange={(event) => move(Number(event.target.value))}
      />
      <p className="total" aria-live="polite">
        <span>{fired ? 'Fired once. Moving the price again sends nothing.' : 'Active. Checking every minute.'}</span>
        {fired && (
          <button type="button" onClick={() => { setPrice(96_000); setFired(false) }}>
            Reset
          </button>
        )}
      </p>
    </div>
  )
}
