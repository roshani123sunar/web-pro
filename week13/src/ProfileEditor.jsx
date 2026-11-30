
import { useState } from 'react'
import './ProfileEditor.css'

function ProfileEditor() {
  const initialForm = {
    name: '',
    studentId: '',
    major: '',
    year: '',
    bio: '',
  }

  const [form, setForm] = useState(initialForm)
  const [photo, setPhoto] = useState('')
  const [skills, setSkills] = useState([])
  const [skillInput, setSkillInput] = useState('')
  const [error, setError] = useState('')
  const [saved, setSaved] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target

    if (name === 'studentId' && !/^\d{0,10}$/.test(value)) {
      return
    }

    setForm((current) => ({
      ...current,
      [name]: value,
    }))

    setSaved(false)
    setError('')
  }

  const handlePhoto = (e) => {
    const file = e.target.files[0]

    if (!file) return

    if (!file.type.startsWith('image/')) {
      setError('Please select a valid image file.')
      e.target.value = ''
      return
    }

    if (file.size > 5 * 1024 * 1024) {
      setError('Image size must be less than 5 MB.')
      e.target.value = ''
      return
    }

    const reader = new FileReader()

    reader.onloadend = () => {
      setPhoto(reader.result)
      setSaved(false)
      setError('')
    }

    reader.readAsDataURL(file)
  }

  const addSkill = (e) => {
    e.preventDefault()

    const newSkill = skillInput.trim()

    if (!newSkill) return

    if (skills.some((skill) => skill.toLowerCase() === newSkill.toLowerCase())) {
      setError('This skill has already been added.')
      return
    }

    setSkills((current) => [...current, newSkill])
    setSkillInput('')
    setSaved(false)
    setError('')
  }

  const removeSkill = (skillToRemove) => {
    setSkills((current) =>
      current.filter((skill) => skill !== skillToRemove)
    )
    setSaved(false)
  }

  const handleSave = (e) => {
    e.preventDefault()

    if (form.name.trim().length < 2) {
      setError('Please enter your full name.')
      return
    }

    if (!/^\d{10}$/.test(form.studentId)) {
      setError('Student ID must contain exactly 10 digits.')
      return
    }

    if (!form.major) {
      setError('Please select your major.')
      return
    }

    if (!form.year) {
      setError('Please select your academic year.')
      return
    }

    if (form.bio.trim().length === 0) {
      setError('Please write a short bio.')
      return
    }

    setError('')
    setSaved(true)

    console.log('Profile Saved:', {
      ...form,
      photo,
      skills,
    })
  }

  const handleReset = () => {
    setForm(initialForm)
    setPhoto('')
    setSkills([])
    setSkillInput('')
    setError('')
    setSaved(false)

    const fileInput = document.getElementById('profile-photo')
    if (fileInput) fileInput.value = ''
  }

  return (
    <section className="profile-editor">
      <div className="profile-heading">
        <span className="profile-label">WEEK 13 HOMEWORK</span>
        <h2>Student Profile Editor</h2>
        <p>Create your student profile and see your changes instantly.</p>
      </div>

      {error && <div className="profile-error">{error}</div>}

      {saved && (
        <div className="profile-success">
          ✓ Your profile has been saved successfully!
        </div>
      )}

      <div className="profile-layout">
        <form className="profile-form" onSubmit={handleSave}>
          <h3>Edit Your Information</h3>
          <p className="profile-form-description">
            Fill in your details below.
          </p>

          <div className="profile-field">
            <label htmlFor="profile-name">Full Name</label>
            <input
              id="profile-name"
              type="text"
              name="name"
              placeholder="Enter your full name"
              value={form.name}
              onChange={handleChange}
            />
          </div>

          <div className="profile-field">
            <label htmlFor="student-id">Student ID</label>
            <input
              id="student-id"
              type="text"
              name="studentId"
              placeholder="Enter 10-digit student ID"
              value={form.studentId}
              onChange={handleChange}
              inputMode="numeric"
              maxLength={10}
            />
            <span className="profile-hint">
              {form.studentId.length}/10 digits
            </span>
          </div>

          <div className="profile-field">
            <label htmlFor="profile-major">Major</label>
            <select
              id="profile-major"
              name="major"
              value={form.major}
              onChange={handleChange}
            >
              <option value="">Select your major</option>
              <option value="Computer Engineering">Computer Engineering</option>
              <option value="Computer Science">Computer Science</option>
              <option value="Software Engineering">Software Engineering</option>
              <option value="Business Administration">Business Administration</option>
              <option value="Other">Other</option>
            </select>
          </div>

          <div className="profile-field">
            <label>Academic Year</label>
            <div className="year-options">
              {['1', '2', '3', '4'].map((year) => (
                <label
                  key={year}
                  className={`year-option ${
                    form.year === year ? 'active' : ''
                  }`}
                >
                  <input
                    type="radio"
                    name="year"
                    value={year}
                    checked={form.year === year}
                    onChange={handleChange}
                  />
                  Year {year}
                </label>
              ))}
            </div>
          </div>

          <div className="profile-field">
            <label htmlFor="profile-bio">Bio</label>
            <textarea
              id="profile-bio"
              name="bio"
              placeholder="Tell us something about yourself..."
              rows="4"
              maxLength={200}
              value={form.bio}
              onChange={handleChange}
            />
            <span className="profile-hint">
              {form.bio.length}/200 characters
            </span>
          </div>

          <div className="profile-field">
            <label htmlFor="profile-photo">Profile Photo</label>
            <input
              id="profile-photo"
              type="file"
              accept="image/*"
              onChange={handlePhoto}
            />
            <span className="profile-hint">
              Maximum file size: 5 MB
            </span>
          </div>

          <div className="profile-field">
            <label htmlFor="skill-input">Skills</label>
            <div className="skill-input-row">
              <input
                id="skill-input"
                type="text"
                placeholder="Add a skill..."
                value={skillInput}
                onChange={(e) => setSkillInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') addSkill(e)
                }}
              />
              <button type="button" onClick={addSkill}>
                Add
              </button>
            </div>

            <div className="profile-skills">
              {skills.map((skill) => (
                <span className="profile-skill" key={skill}>
                  {skill}
                  <button
                    type="button"
                    onClick={() => removeSkill(skill)}
                    aria-label={`Remove ${skill}`}
                  >
                    ×
                  </button>
                </span>
              ))}
            </div>
          </div>

          <div className="profile-actions">
            <button type="button" className="profile-reset" onClick={handleReset}>
              Reset
            </button>
            <button type="submit" className="profile-save">
              Save Profile →
            </button>
          </div>
        </form>

        <div className="profile-preview">
          <div className="preview-top">
            <span>LIVE PREVIEW</span>
            <span className="preview-dot">●</span>
          </div>

          <div className="preview-card">
            <div className="preview-cover" />

            <div className="preview-content">
              <div className="preview-avatar">
                {photo ? (
                  <img src={photo} alt="Student profile" />
                ) : (
                  <span>
                    {form.name.trim()
                      ? form.name.trim().charAt(0).toUpperCase()
                      : '?'}
                  </span>
                )}
              </div>

              <h3>{form.name || 'Your Name'}</h3>
              <p className="preview-major">
                {form.major || 'Your Major'}
              </p>

              <div className="preview-details">
                <div>
                  <span>STUDENT ID</span>
                  <strong>{form.studentId || 'Not provided'}</strong>
                </div>

                <div>
                  <span>ACADEMIC YEAR</span>
                  <strong>{form.year ? `Year ${form.year}` : 'Not selected'}</strong>
                </div>
              </div>

              <div className="preview-bio">
                <h4>About Me</h4>
                <p>{form.bio || 'Your bio will appear here...'}</p>
              </div>

              <div className="preview-skills">
                <h4>My Skills</h4>

                {skills.length > 0 ? (
                  <div className="preview-tags">
                    {skills.map((skill) => (
                      <span key={skill}>{skill}</span>
                    ))}
                  </div>
                ) : (
                  <p className="preview-placeholder">
                    Your skills will appear here.
                  </p>
                )}
              </div>
            </div>
          </div>

          <p className="preview-note">
            Your profile preview updates as you type.
          </p>
        </div>
      </div>
    </section>
  )
}

export default ProfileEditor
