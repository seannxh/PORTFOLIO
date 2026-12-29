import { useState } from 'react'

const before = [
  { line: 41, text: 'public User find(String id) {' },
  { line: 42, text: 'String sql = "SELECT * FROM users WHERE id = " + id;', added: true },
  { line: 43, text: 'return jdbc.queryForObject(sql, mapper);', added: true },
]
const after = [
  { line: 41, text: 'public User find(String id) {' },
  { line: 42, text: 'String sql = "SELECT * FROM users WHERE id = ?";', added: true },
  { line: 43, text: 'return jdbc.queryForObject(sql, mapper, id);', added: true },
]

export default function ReviewDemo() {
  const [fixed, setFixed] = useState(false)

  return (
    <div className="card">
      <p><b>UserRepository.java</b></p>
      <pre>
        {(fixed ? after : before).map((row) => (
          <code key={row.line} className={row.added ? 'added' : undefined}>
            {row.line} {row.added ? '+' : ' '} {row.text}
          </code>
        ))}
      </pre>
      <p className="total" aria-live="polite">
        <span>
          {fixed
            ? 'The id is now a parameter, so it can never run as SQL.'
            : 'Line 42: this puts user input straight into the query, which allows SQL injection.'}
        </span>
        <button type="button" onClick={() => setFixed(!fixed)}>{fixed ? 'Undo' : 'Fix it'}</button>
      </p>
    </div>
  )
}
