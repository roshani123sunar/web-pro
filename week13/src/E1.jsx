
import { useState } from 'react'
import './E1.css'

function E1() {
  const [step, setStep] = useState(1)
  const [submitted, setSubmitted] = useState(false)

  const [form, setForm] = useState({
    name: '',
    email: '',
    username: '',
    password: '',
    confirmPassword: '',
    role: '',
    newsletter: false
  })

  const update = (e) => {
    const { name, value, type, checked } = e.target
    setForm({ ...form, [name]: type === 'checkbox' ? checked : value })
  }

  const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)

  const canContinue =
    step === 1
      ? form.name.trim() !== '' && validEmail
      : step === 2
        ? form.username.trim() !== '' &&
          form.password.length >= 6 &&
          form.password === form.confirmPassword
        : form.role !== ''

  const next = () => {
    if (canContinue) setStep(step + 1)
  }

  const previous = () => setStep(step - 1)

  if (submitted) {
    return (
      <div className="e1-card">
        <h2>Registration Complete!</h2>
        <p>Welcome, {form.name}! Your registration was successful.</p>
        <button onClick={() => {
          setSubmitted(false)
          setStep(1)
          setForm({
            name: '',
            email: '',
            username: '',
            password: '',
            confirmPassword: '',
            role: '',
            newsletter: false
          })
        }}>
          Register Again
        </button>
      </div>
    )
  }

  return (
    <div className="e1-card">
      <h2>Multi-Step Registration</h2>
      <p className="e1-subtitle">Complete all three steps to register.</p>

      <div className="e1-progress">
        <div className={`e1-step ${step >= 1 ? 'active' : ''}`}>1</div>
        <div className={`e1-line ${step >= 2 ? 'active' : ''}`} />
        <div className={`e1-step ${step >= 2 ? 'active' : ''}`}>2</div>
        <div className={`e1-line ${step >= 3 ? 'active' : ''}`} />
        <div className={`e1-step ${step >= 3 ? 'active' : ''}`}>3</div>
      </div>

      <p className="e1-step-label">Step {step} of 3</p>

      {step === 1 && (
        <div className="e1-fields">
          <h3>Personal Information</h3>

          <label>Full Name</label>
          <input
            name="name"
            value={form.name}
            onChange={update}
            placeholder="Enter your full name"
          />

          <label>Email Address</label>
          <input
            name="email"
            type="email"
            value={form.email}
            onChange={update}
            placeholder="Enter your email"
          />
          {form.email && !validEmail && (
            <small>Please enter a valid email address.</small>
          )}
        </div>
      )}

      {step === 2 && (
        <div className="e1-fields">
          <h3>Account Information</h3>

          <label>Username</label>
          <input
            name="username"
            value={form.username}
            onChange={update}
            placeholder="Choose a username"
          />

          <label>Password</label>
          <input
            name="password"
            type="password"
            value={form.password}
            onChange={update}
            placeholder="At least 6 characters"
          />

          <label>Confirm Password</label>
          <input
            name="confirmPassword"
            type="password"
            value={form.confirmPassword}
            onChange={update}
            placeholder="Enter password again"
          />

          {form.password && form.password.length < 6 && (
            <small>Password must be at least 6 characters.</small>
          )}
          {form.confirmPassword && form.password !== form.confirmPassword && (
            <small>Passwords do not match.</small>
          )}
        </div>
      )}

      {step === 3 && (
        <div className="e1-fields">
          <h3>Your Preferences</h3>

          <label>Select Your Role</label>
          <select name="role" value={form.role} onChange={update}>
            <option value="">Choose your role</option>
            <option value="Student">Student</option>
            <option value="Teacher">Teacher</option>
            <option value="Other">Other</option>
          </select>

          <label className="e1-checkbox">
            <input
              type="checkbox"
              name="newsletter"
              checked={form.newsletter}
              onChange={update}
            />
            Subscribe to our newsletter
          </label>

          <div className="e1-review">
            <h3>Review Your Details</h3>
            <p><strong>Name:</strong> {form.name}</p>
            <p><strong>Email:</strong> {form.email}</p>
            <p><strong>Username:</strong> {form.username}</p>
            <p><strong>Role:</strong> {form.role}</p>
            <p><strong>Newsletter:</strong> {form.newsletter ? 'Yes' : 'No'}</p>
          </div>
        </div>
      )}

      <div className="e1-buttons">
        {step > 1 && (
          <button className="e1-back" onClick={previous}>
            Previous
          </button>
        )}

        {step < 3 ? (
          <button onClick={next} disabled={!canContinue}>
            Next
          </button>
        ) : (
          <button onClick={() => setSubmitted(true)} disabled={!canContinue}>
            Complete Registration
          </button>
        )}
      </div>
    </div>
  )
}

export default E1
