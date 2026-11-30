
import { useState } from 'react'
import './E3.css'

function E3() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  })

  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (event) => {
    const { name, value } = event.target

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }))

    setErrors((previous) => ({
      ...previous,
      [name]: '',
    }))

    setSubmitted(false)
  }

  const validateForm = () => {
    const newErrors = {}

    if (form.name.trim().length < 2) {
      newErrors.name = 'Name must contain at least 2 characters.'
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = 'Please enter a valid email address.'
    }

    if (!form.subject.trim()) {
      newErrors.subject = 'Please enter a subject.'
    }

    if (form.message.trim().length < 10) {
      newErrors.message = 'Message must contain at least 10 characters.'
    }

    return newErrors
  }

  const handleSubmit = (event) => {
    event.preventDefault()

    const validationErrors = validateForm()
    setErrors(validationErrors)

    if (Object.keys(validationErrors).length === 0) {
      setSubmitted(true)
      console.log('Contact Form Submitted:', form)
    } else {
      setSubmitted(false)
    }
  }

  const handleReset = () => {
    setForm({
      name: '',
      email: '',
      subject: '',
      message: '',
    })
    setErrors({})
    setSubmitted(false)
  }

  return (
    <div className="e3-container">
      <div className="e3-card">

        <div className="e3-heading">
          <span className="e3-label">EXERCISE 03</span>
          <h2>Contact Form Validation</h2>
          <p>
            Fill out the form below. All fields must be completed correctly
            before submitting.
          </p>
        </div>

        {submitted && (
          <div className="e3-success" role="status">
            <span className="e3-success-icon">✓</span>
            <div>
              <strong>Message sent successfully!</strong>
              <p>Thank you, {form.name}. Your message has been submitted.</p>
            </div>
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate>

          <div className="e3-field">
            <label htmlFor="e3-name">Full Name</label>
            <input
              id="e3-name"
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Enter your full name"
              className={errors.name ? 'e3-invalid' : ''}
            />
            {errors.name && <span className="e3-error">{errors.name}</span>}
          </div>

          <div className="e3-field">
            <label htmlFor="e3-email">Email Address</label>
            <input
              id="e3-email"
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="example@email.com"
              className={errors.email ? 'e3-invalid' : ''}
            />
            {errors.email && <span className="e3-error">{errors.email}</span>}
          </div>

          <div className="e3-field">
            <label htmlFor="e3-subject">Subject</label>
            <input
              id="e3-subject"
              type="text"
              name="subject"
              value={form.subject}
              onChange={handleChange}
              placeholder="What is your message about?"
              className={errors.subject ? 'e3-invalid' : ''}
            />
            {errors.subject && <span className="e3-error">{errors.subject}</span>}
          </div>

          <div className="e3-field">
            <label htmlFor="e3-message">Your Message</label>
            <textarea
              id="e3-message"
              name="message"
              value={form.message}
              onChange={handleChange}
              placeholder="Write your message here..."
              rows="5"
              className={errors.message ? 'e3-invalid' : ''}
            />
            <div className="e3-message-bottom">
              {errors.message && (
                <span className="e3-error">{errors.message}</span>
              )}
              <span className="e3-count">
                {form.message.length} characters
              </span>
            </div>
          </div>

          <div className="e3-actions">
            <button type="submit" className="e3-submit">
              Send Message →
            </button>

            <button
              type="button"
              className="e3-reset"
              onClick={handleReset}
            >
              Reset
            </button>
          </div>

        </form>
      </div>
    </div>
  )
}

export default E3
