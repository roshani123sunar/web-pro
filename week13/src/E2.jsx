
import { useState } from 'react'
import './E2.css'

function E2() {
  const [text, setText] = useState('')
  const maxLength = 200
  const remaining = maxLength - text.length
  const percentage = (text.length / maxLength) * 100

  const handleChange = (event) => {
    setText(event.target.value)
  }

  const handleClear = () => {
    setText('')
  }

  return (
    <div className="e2-container">
      <div className="e2-card">
        <div className="e2-heading">
          <span className="e2-label">EXERCISE 02</span>
          <h2>Live Character Counter</h2>
          <p>
            Start typing and watch your character count update instantly.
          </p>
        </div>

        <label htmlFor="e2-text">Your Message</label>

        <textarea
          id="e2-text"
          className="e2-textarea"
          value={text}
          onChange={handleChange}
          maxLength={maxLength}
          placeholder="Write something here..."
          rows="6"
        />

        <div className="e2-counter">
          <span>{text.length} / {maxLength} characters</span>
          <span className={remaining <= 20 ? 'e2-warning' : ''}>
            {remaining} remaining
          </span>
        </div>

        <div className="e2-progress">
          <div
            className="e2-progress-fill"
            style={{ width: `${percentage}%` }}
          />
        </div>

        {remaining <= 20 && remaining > 0 && (
          <p className="e2-message">
            You're almost at the character limit!
          </p>
        )}

        {remaining === 0 && (
          <p className="e2-message">
            You have reached the maximum character limit.
          </p>
        )}

        <button className="e2-clear" onClick={handleClear}>
          Clear Text
        </button>
      </div>
    </div>
  )
}

export default E2
