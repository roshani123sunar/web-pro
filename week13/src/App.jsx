
import { useState } from 'react'
import './App.css'

import E1 from './E1'
import E2 from './E2'
import E3 from './E3'
import E4 from './E4'
import E5 from './E5'
import ProfileEditor from './ProfileEditor'

const exercises = [
  {
    number: '01',
    title: 'Multi-Step Registration',
    description: 'Build a three-step registration form with validation, navigation and a final review.',
    tag: 'Multi-step Form',
    id: 'E1',
  },
  {
    number: '02',
    title: 'Live Character Counter',
    description: 'Create a textarea with a live character counter and a 200-character limit.',
    tag: 'React State',
    id: 'E2',
  },
  {
    number: '03',
    title: 'Contact Form Validation',
    description: 'Build a contact form with input validation and a success message.',
    tag: 'Form Validation',
    id: 'E3',
  },
  {
    number: '04',
    title: 'Skills Checklist',
    description: 'Create an interactive checklist with a selected skills counter.',
    tag: 'Checkboxes',
    id: 'E4',
  },
  {
    number: '05',
    title: 'Course Feedback Form',
    description: 'Collect student feedback with ratings and comments.',
    tag: 'React Forms',
    id: 'E5',
  },
]

function App() {
  const [activeExercise, setActiveExercise] = useState(null)
  const [showHomework, setShowHomework] = useState(false)

  const openExercise = (id) => {
    setActiveExercise(id)

    setTimeout(() => {
      document.getElementById('active-exercise')?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      })
    }, 100)
  }

  return (
    <div className="app">

      {/* NAVIGATION */}
      <header className="navbar">
        <a href="#home" className="logo">
          ROSHANI<span>.</span>
        </a>

        <nav className="nav-links">
          <a href="#home">Home</a>
          <a href="#portfolio">Portfolio</a>
          <a href="#exercises">Exercises</a>
          <a href="#homework">Homework</a>
        </nav>

        <a href="#exercises" className="nav-button">
          Explore Projects ↗
        </a>
      </header>

      <main>

        {/* HERO */}
        <section className="hero" id="home">
          <div className="hero-content">
            <span className="eyebrow">
              GACHON UNIVERSITY · WEB PROGRAMMING
            </span>

            <h1>
              My React
              <span> Learning Journey.</span>
            </h1>

            <p>
              Welcome to my learning portfolio! Here I showcase my React
              exercises, homework projects and web development progress.
            </p>

            <div className="hero-buttons">
              <a href="#exercises" className="primary-button">
                Explore Exercises →
              </a>

              <a href="#portfolio" className="secondary-button">
                About Me
              </a>
            </div>

            <div className="hero-info">
              <span>✦ React</span>
              <span>✦ JavaScript</span>
              <span>✦ Vite</span>
            </div>
          </div>

          <div className="hero-card">
            <div className="hero-card-icon">⚛</div>
            <span className="card-label">MY LEARNING JOURNEY</span>
            <h2>Learn. Practice. Create.</h2>
            <p>Building my skills one project at a time.</p>

            <div className="progress-line">
              <span></span>
            </div>

            <div className="hero-card-bottom">
              <span>REACT PRACTICE</span>
              <span>WEEK 13</span>
            </div>
          </div>
        </section>

        {/* PORTFOLIO */}
        <section className="section" id="portfolio">
          <div className="section-heading">
            <span className="eyebrow">01 / ABOUT ME</span>
            <h2>My Portfolio</h2>
            <p>Get to know me and explore my personal work.</p>
          </div>

          <div className="portfolio-card">
            <div className="portfolio-left">
              <div className="portfolio-avatar">RS</div>
              <span className="student-label">COMPUTER ENGINEERING</span>
            </div>

            <div className="portfolio-details">
              <h3>Roshani Sunar</h3>

              <p className="student-info">
                Computer Engineering Student · Gachon University
              </p>

              <p className="portfolio-description">
                Hello! I'm from Nepal and currently studying in South Korea.
                I'm passionate about technology, web development and
                learning new things.
              </p>

              <div className="portfolio-links">
                <a
                  href="https://roshani123sunar.github.io/portfolio/"
                  target="_blank"
                  rel="noreferrer"
                  className="primary-button"
                >
                  <span>↗</span> Live Portfolio
                </a>

                <a
                  href="https://github.com/roshani123sunar/portfolio"
                  target="_blank"
                  rel="noreferrer"
                  className="secondary-button"
                >
                  <span>⌘</span> GitHub Repository
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* EXERCISES */}
        <section className="section exercises-section" id="exercises">
          <div className="section-heading">
            <span className="eyebrow">02 / PRACTICE & LEARN</span>
            <h2>Week 13 Exercises</h2>
            <p>
              Five practical exercises to improve my React form-handling skills.
            </p>
          </div>

          <div className="exercise-grid">
            {exercises.map((exercise) => (
              <article className="exercise-card" key={exercise.number}>
                <div className="exercise-top">
                  <span className="exercise-number">
                    {exercise.number}
                  </span>

                  <span className="exercise-tag">
                    {exercise.tag}
                  </span>
                </div>

                <div className="exercise-icon">✧</div>

                <h3>{exercise.title}</h3>
                <p>{exercise.description}</p>

                <button
                  className="card-link"
                  onClick={() => openExercise(exercise.id)}
                >
                  Explore Exercise <span>↗</span>
                </button>
              </article>
            ))}
          </div>

          {/* SELECTED EXERCISE */}
          {activeExercise && (
            <div className="active-exercise" id="active-exercise">
              <button
                className="back-button"
                onClick={() => setActiveExercise(null)}
              >
                ← Back to Exercises
              </button>

              {activeExercise === 'E1' && <E1 />}
              {activeExercise === 'E2' && <E2 />}
              {activeExercise === 'E3' && <E3 />}
              {activeExercise === 'E4' && <E4 />}
              {activeExercise === 'E5' && <E5 />}
            </div>
          )}
        </section>

        
        {/* HOMEWORK */}
<section className="section" id="homework">
  <div className="section-heading">
    <span className="eyebrow">03 / WEEK 13 ASSIGNMENT</span>
    <h2>Homework Project</h2>
    <p>
      My main React homework project.
    </p>
  </div>

  {!showHomework && (
    <div className="homework-card">
      <div className="homework-icon">✦</div>

      <div className="homework-content">
        <span className="exercise-tag">MAIN HOMEWORK</span>

        <h3>Student Profile Editor</h3>

        <p>
          Create and edit a student profile using controlled components,
          form validation, image preview and a profile card.
        </p>

        <button
          className="card-link"
          onClick={() => {
            setShowHomework(true)

            setTimeout(() => {
              document
                .getElementById('active-homework')
                ?.scrollIntoView({
                  behavior: 'smooth',
                  block: 'start',
                })
            }, 100)
          }}
        >
          Explore Homework <span>↗</span>
        </button>
      </div>
    </div>
  )}

  {showHomework && (
    <div className="active-exercise" id="active-homework">
      <button
        className="back-button"
        onClick={() => setShowHomework(false)}
      >
        ← Back to Homework
      </button>

      <ProfileEditor />
    </div>
  )}
</section>

        {/* LEARNING */}
        <section className="learning-section">
          <span className="eyebrow">04 / MY LEARNING GOALS</span>

          <h2>Turning React concepts into real projects.</h2>

          <p>
            Controlled inputs, form submission, validation, useState,
            useRef and reusable React components.
          </p>

          <div className="learning-tags">
            <span>React</span>
            <span>useState</span>
            <span>useRef</span>
            <span>Form Validation</span>
            <span>JavaScript</span>
          </div>
        </section>

      </main>

      {/* FOOTER */}
      <footer className="footer">
        <a href="#home" className="logo">
          Sunar Roshani<span>.</span>
        </a>

        <p>
          Web Programming | Roshani Sunar | Gachon University
        </p>

        <p>Week 13 · React Forms & Controlled Components</p>

        <div className="footer-links">
          <a
            href="https://roshani123sunar.github.io/portfolio/"
            target="_blank"
            rel="noreferrer"
          >
            Portfolio
          </a>

          <a
            href="https://github.com/roshani123sunar/portfolio"
            target="_blank"
            rel="noreferrer"
          >
            GitHub
          </a>
        </div>

        <p className="copyright">
          © 2026 Roshani Sunar
        </p>
      </footer>

    </div>
  )
}

export default App
