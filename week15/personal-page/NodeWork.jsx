// Node.js page for your React portfolio. It reuses your existing portfolio.css classes
// (container, section-heading, section-intro, project-grid, project-card, eyebrow).
// Usage: import NodeWork from './pages/NodeWork' and add <Route path="node" element={<NodeWork />} />
import './NodeWork.css'

// Assumes you copied node-lab, exercises and grade-calculator into your week15 folder.
const REPO = 'https://github.com/roshani123sunar/web-pro/tree/main/week15'

const projects = [
  {
    title: 'Simple Node.js Server',
    tag: 'Lab',
    text: 'An HTTP server built with the core http module. Routes: GET / (welcome), GET /time (JSON timestamp), GET /data (JSON read with fs) and a 404 for everything else. The port comes from a .env file via dotenv.',
    tech: ['Node.js', 'http', 'fs', 'dotenv', 'npm'],
    code: 'npm install\nnpm start   # http://localhost:3000',
    link: `${REPO}/server.js`,
  },
  {
    title: 'Student Grade Calculator CLI',
    tag: 'Challenge',
    text: 'A command-line tool that reads student scores from JSON, calculates each average and letter grade, and writes the results to grades.json.',
    tech: ['Node.js', 'fs', 'path', 'JSON'],
    code: 'node grades.js',
    link: `${REPO}/grade-calculator`,
  },
  {
    title: 'Practice Exercises',
    tag: 'Exercises',
    text: 'Blocking vs non-blocking file reads, a CommonJS math module, a directory file-size report using fs/promises, and a .gitignore for Node projects.',
    tech: ['readFileSync', 'require()', 'fs/promises', '.gitignore'],
    code: "const { subtract } = require('./math-utils')",
    link: `${REPO}/exercises`,
  },
]

export default function NodeWork() {
  return (
    <section id="node-work">
      <div className="container">
        <div className="section-heading">
          <h2>Node.js Work</h2>
          <p className="section-intro">
            Server-side JavaScript projects from Week 15: a web server, a CLI tool and core Node.js exercises.
          </p>
        </div>
        <div className="project-grid">
          {projects.map((p) => (
            <article className="project-card" key={p.title}>
              <div className="eyebrow">{p.tag}</div>
              <h3>{p.title}</h3>
              <p>{p.text}</p>
              <pre className="node-work__code"><code>{p.code}</code></pre>
              <ul className="node-work__tech">
                {p.tech.map((t) => <li key={t}>{t}</li>)}
              </ul>
              <a href={p.link} target="_blank" rel="noreferrer">View code →</a>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
