
import { createRoot } from 'react-dom/client'

import Explorer from './ex/Explorer'
import E1 from './ex/E1'
import E2 from './ex/E2'
import E3 from './ex/E3'
import E4 from './ex/E4'

import explorer from './ex/Explorer.jsx?raw'
import c1 from './ex/E1.jsx?raw'
import c2 from './ex/E2.jsx?raw'
import c3 from './ex/E3.jsx?raw'
import c4 from './ex/E4.jsx?raw'

import './portfolio.css'
import './exercises.css'

const items = [
  [
    'E1: GitHub Repository Explorer',
    'Search a GitHub username, display the 10 latest repositories, and filter them by programming language.',
    Explorer,
    explorer
  ],
  [
    'E2: Async work inside useEffect',
    'An async effect callback returns a Promise. React expects a cleanup function or nothing, so define and call an async function inside the effect.',
    E1,
    c1
  ],
  [
    'E3: Fetch a post',
    'Fetch a post from JSONPlaceholder and display its title or an error.',
    E2,
    c2
  ],
  [
    'E4: res.json() and JSON.parse()',
    'Compare asynchronous response parsing with synchronous JSON string parsing.',
    E3,
    c3
  ],
  [
    'E5: HTTP status and content type',
    'Check response status, response.ok, and content type before processing the response.',
    E4,
    c4
  ],
]

createRoot(document.getElementById('root')).render(
  <main className="container">
    <p><a href="../">Back to Week 14-1</a></p>

    <h2>Practice with APIs</h2>
    <p>
      Explore API requests, asynchronous JavaScript, and response handling.
      Each exercise includes its source code and a live demonstration.
    </p>

    {items.map(([title, description, Demo, code]) => (
      <article className="small-card task" key={title}>
        <h3>{title}</h3>
        <p>{description}</p>

        <div className="split">
          <pre>
            <code>{code}</code>
          </pre>

          <div className="exercise-output">
            <h4>Live Output</h4>
            <Demo />
          </div>
        </div>
      </article>
    ))}
  </main>
)
