
import { useState } from 'react'
import './E5.css'

function E5() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    course: '',
    rating: 0,
    feedback: '',
  })

  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target

    setForm((current) => ({
      ...current,
      [name]: value,
    }))

    setErrors((current) => ({
      ...current,
      [name]: '',
    }))

    setSubmitted(false)
  }

  const handleRating = (value) => {
    setForm((current) => ({
      ...current,
      rating: value,
    }))

    setErrors((current) => ({
      ...current,
      rating: '',
    }))

    setSubmitted(false)
  }

  const validateForm = () => {
    const newErrors = {}

    if (form.name.trim().length < 2) {
      newErrors.name = 'Please enter your name (at least 2 characters).'
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = 'Please enter a valid email address.'
    }

    if (!form.course) {
      newErrors.course = 'Please select a course.'
    }

    if (form.rating === 0) {
      newErrors.rating = 'Please select a star rating.'
    }

    if (form.feedback.trim().length < 10) {
      newErrors.feedback = 'Feedback must be at least 10 characters.'
    }

    return newErrors
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    const newErrors = validateForm()
    setErrors(newErrors)

    if (Object.keys(newErrors).length === 0) {
      setSubmitted(true)
      console.log('Course Feedback Submitted:', form)
    }
  }

  const handleReset = () => {
    setForm({
      name: '',
      email: '',
      course: '',
      rating: 0,
      feedback: '',
    })

    setErrors({})
    setSubmitted(false)
  }

  return (
    <section className="e5-container">
      <div className="e5-card">
        <div className="e5-header">
          <span className="e5-label">EXERCISE 05</span>
          <h2>Course Feedback</h2>
          <p>Share your learning experience with us.</p>
        </div>

        {submitted && (
          <div className="e5-success" role="status">
            <span className="e5-success-icon">✓</span>
            <div>
              <strong>Thank you for your feedback!</strong>
              <p>Your response has been submitted successfully.</p>
            </div>
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate>
          <div className="e5-field-row">
            <div className="e5-field">
              <label htmlFor="e5-name">Student Name</label>
              <input
                id="e5-name"
                type="text"
                name="name"
                placeholder="Enter your name"
                value={form.name}
                onChange={handleChange}
                className={errors.name ? 'e5-invalid' : ''}
              />
              {errors.name && <span className="e5-error">{errors.name}</span>}
            </div>

            <div className="e5-field">
              <label htmlFor="e5-email">Email Address</label>
              <input
                id="e5-email"
                type="email"
                name="email"
                placeholder="example@email.com"
                value={form.email}
                onChange={handleChange}
                className={errors.email ? 'e5-invalid' : ''}
              />
              {errors.email && <span className="e5-error">{errors.email}</span>}
            </div>
          </div>

          <div className="e5-field">
            <label htmlFor="e5-course">Select Course</label>
            <select
              id="e5-course"
              name="course"
              value={form.course}
              onChange={handleChange}
              className={errors.course ? 'e5-invalid' : ''}
            >
              <option value="">Choose a course</option>
              <option value="Web Programming">Web Programming</option>
              <option value="Computer Programming">Computer Programming</option>
              <option value="Database Systems">Database Systems</option>
              <option value="Operating Systems">Operating Systems</option>
              <option value="Computer Networks">Computer Networks</option>
            </select>
            {errors.course && <span className="e5-error">{errors.course}</span>}
          </div>

          <div className="e5-field">
            <label>How would you rate this course?</label>
            <div className="e5-rating">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  type="button"
                  key={star}
                  className={`e5-star ${form.rating >= star ? 'active' : ''}`}
                  onClick={() => handleRating(star)}
                  aria-label={`Rate ${star} out of 5 stars`}
                  aria-pressed={form.rating === star}
                >
                  ★
                </button>
              ))}
              <span className="e5-rating-text">
                {form.rating === 0
                  ? 'Select a rating'
                  : `${form.rating} out of 5`}
              </span>
            </div>
            {errors.rating && <span className="e5-error">{errors.rating}</span>}
          </div>

          <div className="e5-field">
            <label htmlFor="e5-feedback">Your Feedback</label>
            <textarea
              id="e5-feedback"
              name="feedback"
              placeholder="Tell us what you liked or what could be improved..."
              rows="5"
              maxLength="500"
              value={form.feedback}
              onChange={handleChange}
              className={errors.feedback ? 'e5-invalid' : ''}
            />
            <div className="e5-textarea-bottom">
              {errors.feedback && (
                <span className="e5-error">{errors.feedback}</span>
              )}
              <span className="e5-character-count">
                {form.feedback.length}/500 characters
              </span>
            </div>
          </div>

          <div className="e5-actions">
            <button type="button" className="e5-reset" onClick={handleReset}>
              Reset Form
            </button>
            <button type="submit" className="e5-submit">
              Submit Feedback →
            </button>
          </div>
        </form>
      </div>
    </section>
  )
}

export default E5
