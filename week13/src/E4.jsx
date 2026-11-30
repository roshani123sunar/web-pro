
import { useState } from 'react'
import './E4.css'

const skillsList = [
  'HTML',
  'CSS',
  'JavaScript',
  'React',
  'Python',
  'Java',
  'C++',
  'UI/UX Design',
  'Git & GitHub',
  'Responsive Design',
  'Problem Solving',
  'Communication',
]

function E4() {
  const [selectedSkills, setSelectedSkills] = useState([])

  const toggleSkill = (skill) => {
    setSelectedSkills((previous) =>
      previous.includes(skill)
        ? previous.filter((item) => item !== skill)
        : [...previous, skill]
    )
  }

  const clearSkills = () => {
    setSelectedSkills([])
  }

  const progress = (selectedSkills.length / skillsList.length) * 100

  return (
    <div className="e4-container">
      <div className="e4-card">
        <div className="e4-header">
          <span className="e4-label">EXERCISE 04</span>
          <h2>My Skills Checklist</h2>
          <p>
            Select the skills you have learned or want to develop.
            Your selected skills will appear below.
          </p>
        </div>

        <div className="e4-progress-section">
          <div className="e4-progress-info">
            <span>Skills selected</span>
            <strong>
              {selectedSkills.length} / {skillsList.length}
            </strong>
          </div>

          <div className="e4-progress-track">
            <div
              className="e4-progress-fill"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        <div className="e4-skills-grid">
          {skillsList.map((skill) => (
            <label
              key={skill}
              className={`e4-skill-option ${
                selectedSkills.includes(skill) ? 'selected' : ''
              }`}
            >
              <input
                type="checkbox"
                checked={selectedSkills.includes(skill)}
                onChange={() => toggleSkill(skill)}
              />
              <span className="e4-custom-checkbox">
                {selectedSkills.includes(skill) ? '✓' : ''}
              </span>
              <span>{skill}</span>
            </label>
          ))}
        </div>

        <div className="e4-selected-section">
          <div className="e4-selected-heading">
            <h3>Selected Skills</h3>
            <span>{selectedSkills.length} selected</span>
          </div>

          {selectedSkills.length > 0 ? (
            <div className="e4-tags">
              {selectedSkills.map((skill) => (
                <span className="e4-tag" key={skill}>
                  {skill}
                  <button
                    type="button"
                    onClick={() => toggleSkill(skill)}
                    aria-label={`Remove ${skill}`}
                  >
                    ×
                  </button>
                </span>
              ))}
            </div>
          ) : (
            <p className="e4-empty">
              No skills selected yet. Choose some skills above!
            </p>
          )}
        </div>

        <div className="e4-footer">
          <p>
            {selectedSkills.length === skillsList.length
              ? 'Amazing! You selected every skill.'
              : `You have selected ${selectedSkills.length} skill${
                  selectedSkills.length === 1 ? '' : 's'
                } so far.`}
          </p>

          <button
            type="button"
            className="e4-clear-button"
            onClick={clearSkills}
            disabled={selectedSkills.length === 0}
          >
            Clear All
          </button>
        </div>
      </div>
    </div>
  )
}

export default E4

