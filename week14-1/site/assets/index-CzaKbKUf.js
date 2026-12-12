import{r as l,u as g,j as e,c as j}from"./portfolio-C-Hl1LJC.js";function N(){const[n,o]=l.useState(""),[r,a]=l.useState(""),[i,t]=l.useState("All"),c=r?`https://api.github.com/users/${encodeURIComponent(r)}/repos?sort=updated&per_page=10`:null,{data:u,loading:p,error:d}=g(c),h=Array.isArray(u)?u:[];function x(s){s.preventDefault();const m=n.trim();m&&(t("All"),a(m))}const f=["All",...new Set(h.map(s=>s.language).filter(Boolean))];return e.jsxs("section",{className:"explorer",children:[e.jsx("h3",{children:"GitHub Repository Explorer"}),e.jsx("p",{children:"Enter a GitHub username to explore their latest repositories."}),e.jsxs("form",{onSubmit:x,className:"explorer-form",children:[e.jsx("input",{type:"text",value:n,onChange:s=>o(s.target.value),placeholder:"Enter GitHub username","aria-label":"GitHub username"}),e.jsx("button",{type:"submit",className:"button",children:"Search"})]}),p&&e.jsxs("div",{className:"explorer-loading",role:"status",children:[e.jsx("span",{className:"spinner"}),e.jsx("p",{children:"Loading repositories..."})]}),d&&e.jsx("div",{className:"explorer-error",role:"alert",children:d.includes("404")?"GitHub user not found. Please check the username.":d}),u&&e.jsxs(e.Fragment,{children:[e.jsxs("div",{className:"explorer-toolbar",children:[e.jsxs("p",{children:["Found ",e.jsx("strong",{children:h.length})," repositories"]}),e.jsxs("label",{children:["Filter by language",e.jsx("select",{value:i,onChange:s=>t(s.target.value),children:f.map(s=>e.jsx("option",{value:s,children:s},s))})]})]}),e.jsx("div",{className:"repo-list",children:h.filter(s=>i==="All"||s.language===i).map(s=>e.jsxs("article",{className:"repo-card",children:[e.jsx("h4",{children:e.jsx("a",{href:s.html_url,target:"_blank",rel:"noreferrer",children:s.name})}),e.jsx("p",{children:s.description||"No description available."}),e.jsxs("div",{className:"repo-meta",children:[e.jsxs("span",{children:["★ ",s.stargazers_count," stars"]}),e.jsx("span",{children:s.language||"No language"}),e.jsxs("span",{children:["Updated ",new Date(s.updated_at).toLocaleDateString()]})]})]},s.id))}),h.length===0&&e.jsx("p",{children:"No public repositories found."})]}),!r&&!p&&e.jsx("p",{className:"explorer-hint",children:"Try searching for a GitHub username to see the results here."})]})}function v({onEvent:n}){const[o,r]=l.useState(new Date);return l.useEffect(()=>{n("Clock mounted.");const a=setInterval(()=>{r(new Date)},1e3);return()=>{clearInterval(a),n("Clock unmounted. Timer cleaned up.")}},[]),e.jsxs("div",{children:[e.jsx("h4",{children:"Current time"}),e.jsx("p",{children:o.toLocaleTimeString()}),e.jsx("p",{children:"The clock updates every second."})]})}function b(){const[n,o]=l.useState(!1),[r,a]=l.useState([]);function i(t){a(c=>[`${new Date().toLocaleTimeString()} — ${t}`,...c].slice(0,5))}return e.jsxs("section",{children:[e.jsx("h4",{children:"Clock Component"}),e.jsx("button",{className:"button",onClick:()=>o(t=>!t),children:n?"Unmount Clock":"Mount Clock"}),n&&e.jsx(v,{onEvent:i}),e.jsx("h4",{children:"Event Log"}),r.length===0?e.jsx("p",{children:"No events yet. Mount the clock to begin."}):e.jsx("ul",{children:r.map((t,c)=>e.jsx("li",{children:t},c))})]})}function y(){const[n,o]=l.useState(1),{data:r,loading:a,error:i}=g(`https://jsonplaceholder.typicode.com/posts/${n}`);return e.jsxs("section",{children:[e.jsx("h4",{children:"Post Details"}),e.jsx("div",{className:"post-buttons",children:[1,2,9999].map(t=>e.jsx("button",{className:"button",onClick:()=>o(t),children:t===9999?"Missing Post":`Post ${t}`},t))}),a&&e.jsx("p",{role:"status",children:"Loading post..."}),i&&e.jsx("p",{className:"error",children:i}),r&&e.jsxs("article",{className:"repo-card",children:[e.jsxs("p",{children:[e.jsx("strong",{children:"Post ID:"})," ",r.id]}),e.jsx("h4",{children:r.title}),e.jsx("p",{children:r.body})]})]})}function S(){const[n,o]=l.useState(""),[r,a]=l.useState(!1);async function i(){a(!0),o("");try{const t=await fetch("https://jsonplaceholder.typicode.com/users/1");if(!t.ok)throw new Error(`Request failed: ${t.status}`);const c=t.json(),u=JSON.stringify({name:"Roshani",university:"Gachon University"}),p=JSON.parse(u),d=await c;o(`JSON.parse(): ${p.name}

res.json() initially returns a Promise: ${c instanceof Promise}

After awaiting res.json(): ${d.name}

Both methods give us JavaScript objects, but they work differently.`)}catch(t){o(t.message)}finally{a(!1)}}return e.jsxs("section",{children:[e.jsx("h4",{children:"JSON Parsing Comparison"}),e.jsx("button",{className:"button",onClick:i,disabled:r,children:r?"Fetching...":"Compare Methods"}),n&&e.jsx("pre",{className:"result-output",children:n})]})}function k(){const[n,o]=l.useState(null),[r,a]=l.useState(!1);async function i(t){a(!0),o(null);try{const c=await fetch(t),u=c.headers.get("content-type")||"Not provided",p=u.includes("application/json");o({status:c.status,ok:c.ok,contentType:u,isJSON:p,message:c.ok?"Request successful.":"The server returned an error."})}catch(c){o({error:c.message})}finally{a(!1)}}return e.jsxs("section",{children:[e.jsx("h4",{children:"Response Checker"}),e.jsxs("div",{className:"post-buttons",children:[e.jsx("button",{className:"button",onClick:()=>i("https://jsonplaceholder.typicode.com/posts/1"),children:"JSON Post"}),e.jsx("button",{className:"button",onClick:()=>i("https://jsonplaceholder.typicode.com/posts/9999"),children:"Missing Post"}),e.jsx("button",{className:"button",onClick:()=>i("https://example.com"),children:"HTML Webpage"})]}),r&&e.jsx("p",{role:"status",children:"Checking response..."}),n&&e.jsx("div",{className:"repo-card",children:n.error?e.jsx("p",{className:"error",children:n.error}):e.jsxs(e.Fragment,{children:[e.jsxs("p",{children:[e.jsx("strong",{children:"Status:"})," ",n.status]}),e.jsxs("p",{children:[e.jsx("strong",{children:"Response OK:"})," ",String(n.ok)]}),e.jsxs("p",{children:[e.jsx("strong",{children:"Content Type:"})," ",n.contentType]}),e.jsxs("p",{children:[e.jsx("strong",{children:"JSON Content:"})," ",String(n.isJSON)]}),e.jsx("p",{children:n.message}),e.jsx("p",{children:n.isJSON?"This response has a JSON content type.":"Do not parse this response as JSON without checking its format."})]})})]})}const C=`
import { useState } from 'react'
import useFetch from '../hooks/useFetch'

export default function Explorer() {
  const [username, setUsername] = useState('')
  const [searchName, setSearchName] = useState('')
  const [language, setLanguage] = useState('All')

  const url = searchName
    ? \`https://api.github.com/users/\${encodeURIComponent(searchName)}/repos?sort=updated&per_page=10\`
    : null

  const { data, loading, error } = useFetch(url)
  const repos = Array.isArray(data) ? data : []

  function search(e) {
    e.preventDefault()
    const value = username.trim()

    if (!value) return

    setLanguage('All')
    setSearchName(value)
  }

  const languages = [
    'All',
    ...new Set(repos.map(repo => repo.language).filter(Boolean))
  ]

  return (
    <section className="explorer">
      <h3>GitHub Repository Explorer</h3>
      <p>Enter a GitHub username to explore their latest repositories.</p>

      <form onSubmit={search} className="explorer-form">
        <input
          type="text"
          value={username}
          onChange={e => setUsername(e.target.value)}
          placeholder="Enter GitHub username"
          aria-label="GitHub username"
        />

        <button type="submit" className="button">
          Search
        </button>
      </form>

      {loading && (
        <div className="explorer-loading" role="status">
          <span className="spinner"></span>
          <p>Loading repositories...</p>
        </div>
      )}

      {error && (
        <div className="explorer-error" role="alert">
          {error.includes('404')
            ? 'GitHub user not found. Please check the username.'
            : error}
        </div>
      )}

      {data && (
        <>
          <div className="explorer-toolbar">
            <p>
              Found <strong>{repos.length}</strong> repositories
            </p>

            <label>
              Filter by language
              <select
                value={language}
                onChange={e => setLanguage(e.target.value)}
              >
                {languages.map(lang => (
                  <option key={lang} value={lang}>
                    {lang}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <div className="repo-list">
            {repos
              .filter(repo =>
                language === 'All' || repo.language === language
              )
              .map(repo => (
                <article className="repo-card" key={repo.id}>
                  <h4>
                    <a
                      href={repo.html_url}
                      target="_blank"
                      rel="noreferrer"
                    >
                      {repo.name}
                    </a>
                  </h4>

                  <p>
                    {repo.description || 'No description available.'}
                  </p>

                  <div className="repo-meta">
                    <span>★ {repo.stargazers_count} stars</span>
                    <span>{repo.language || 'No language'}</span>
                    <span>
                      Updated {new Date(repo.updated_at).toLocaleDateString()}
                    </span>
                  </div>
                </article>
              ))}
          </div>

          {repos.length === 0 && (
            <p>No public repositories found.</p>
          )}
        </>
      )}

      {!searchName && !loading && (
        <p className="explorer-hint">
          Try searching for a GitHub username to see the results here.
        </p>
      )}
    </section>
  )
}
`,E=`
import { useEffect, useState } from 'react'

function ClockDemo({ onEvent }) {
  const [time, setTime] = useState(new Date())

  useEffect(() => {
    onEvent('Clock mounted.')

    const timer = setInterval(() => {
      setTime(new Date())
    }, 1000)

    return () => {
      clearInterval(timer)
      onEvent('Clock unmounted. Timer cleaned up.')
    }
  }, [])

  return (
    <div>
      <h4>Current time</h4>
      <p>{time.toLocaleTimeString()}</p>
      <p>The clock updates every second.</p>
    </div>
  )
}

export default function E1() {
  const [mounted, setMounted] = useState(false)
  const [events, setEvents] = useState([])

  function addEvent(message) {
    setEvents(previous => [
      \`\${new Date().toLocaleTimeString()} — \${message}\`,
      ...previous
    ].slice(0, 5))
  }

  return (
    <section>
      <h4>Clock Component</h4>

      <button
        className="button"
        onClick={() => setMounted(value => !value)}
      >
        {mounted ? 'Unmount Clock' : 'Mount Clock'}
      </button>

      {mounted && <ClockDemo onEvent={addEvent} />}

      <h4>Event Log</h4>
      {events.length === 0 ? (
        <p>No events yet. Mount the clock to begin.</p>
      ) : (
        <ul>
          {events.map((event, index) => (
            <li key={index}>{event}</li>
          ))}
        </ul>
      )}
    </section>
  )
}
`,R=`
import { useState } from 'react'
import useFetch from '../hooks/useFetch'

export default function E2() {
  const [postId, setPostId] = useState(1)

  const { data, loading, error } = useFetch(
    \`https://jsonplaceholder.typicode.com/posts/\${postId}\`
  )

  return (
    <section>
      <h4>Post Details</h4>

      <div className="post-buttons">
        {[1, 2, 9999].map(id => (
          <button
            key={id}
            className="button"
            onClick={() => setPostId(id)}
          >
            {id === 9999 ? 'Missing Post' : \`Post \${id}\`}
          </button>
        ))}
      </div>

      {loading && <p role="status">Loading post...</p>}

      {error && <p className="error">{error}</p>}

      {data && (
        <article className="repo-card">
          <p><strong>Post ID:</strong> {data.id}</p>
          <h4>{data.title}</h4>
          <p>{data.body}</p>
        </article>
      )}
    </section>
  )
}
`,w=`
import { useState } from 'react'

export default function E3() {
  const [result, setResult] = useState('')
  const [loading, setLoading] = useState(false)

  async function compare() {
    setLoading(true)
    setResult('')

    try {
      const response = await fetch(
        'https://jsonplaceholder.typicode.com/users/1'
      )

      if (!response.ok) {
        throw new Error(\`Request failed: \${response.status}\`)
      }

      const pending = response.json()

      const text = JSON.stringify({
        name: 'Roshani',
        university: 'Gachon University'
      })

      const parsed = JSON.parse(text)
      const fromResponse = await pending

      setResult(
        \`JSON.parse(): \${parsed.name}\\n\\n\` +
        \`res.json() initially returns a Promise: \${pending instanceof Promise}\\n\\n\` +
        \`After awaiting res.json(): \${fromResponse.name}\\n\\n\` +
        \`Both methods give us JavaScript objects, but they work differently.\`
      )
    } catch (error) {
      setResult(error.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <section>
      <h4>JSON Parsing Comparison</h4>

      <button
        className="button"
        onClick={compare}
        disabled={loading}
      >
        {loading ? 'Fetching...' : 'Compare Methods'}
      </button>

      {result && (
        <pre className="result-output">
          {result}
        </pre>
      )}
    </section>
  )
}
`,J=`
import { useState } from 'react'

export default function E4() {
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)

  async function check(url) {
    setLoading(true)
    setResult(null)

    try {
      const response = await fetch(url)

      const contentType = response.headers.get('content-type') || 'Not provided'
      const isJSON = contentType.includes('application/json')

      setResult({
        status: response.status,
        ok: response.ok,
        contentType,
        isJSON,
        message: response.ok
          ? 'Request successful.'
          : 'The server returned an error.'
      })
    } catch (error) {
      setResult({ error: error.message })
    } finally {
      setLoading(false)
    }
  }

  return (
    <section>
      <h4>Response Checker</h4>

      <div className="post-buttons">
        <button
          className="button"
          onClick={() =>
            check('https://jsonplaceholder.typicode.com/posts/1')
          }
        >
          JSON Post
        </button>

        <button
          className="button"
          onClick={() =>
            check('https://jsonplaceholder.typicode.com/posts/9999')
          }
        >
          Missing Post
        </button>

        <button
          className="button"
          onClick={() => check('https://example.com')}
        >
          HTML Webpage
        </button>
      </div>

      {loading && <p role="status">Checking response...</p>}

      {result && (
        <div className="repo-card">
          {result.error ? (
            <p className="error">{result.error}</p>
          ) : (
            <>
              <p><strong>Status:</strong> {result.status}</p>
              <p><strong>Response OK:</strong> {String(result.ok)}</p>
              <p><strong>Content Type:</strong> {result.contentType}</p>
              <p>
                <strong>JSON Content:</strong> {String(result.isJSON)}
              </p>
              <p>{result.message}</p>
              <p>
                {result.isJSON
                  ? 'This response has a JSON content type.'
                  : 'Do not parse this response as JSON without checking its format.'}
              </p>
            </>
          )}
        </div>
      )}
    </section>
  )
}
`,O=[["E1: GitHub Repository Explorer","Search a GitHub username, display the 10 latest repositories, and filter them by programming language.",N,C],["E2: Async work inside useEffect","An async effect callback returns a Promise. React expects a cleanup function or nothing, so define and call an async function inside the effect.",b,E],["E3: Fetch a post","Fetch a post from JSONPlaceholder and display its title or an error.",y,R],["E4: res.json() and JSON.parse()","Compare asynchronous response parsing with synchronous JSON string parsing.",S,w],["E5: HTTP status and content type","Check response status, response.ok, and content type before processing the response.",k,J]];j.createRoot(document.getElementById("root")).render(e.jsxs("main",{className:"container",children:[e.jsx("p",{children:e.jsx("a",{href:"../",children:"Back to Week 14-1"})}),e.jsx("h2",{children:"Practice with APIs"}),e.jsx("p",{children:"Explore API requests, asynchronous JavaScript, and response handling. Each exercise includes its source code and a live demonstration."}),O.map(([n,o,r,a])=>e.jsxs("article",{className:"small-card task",children:[e.jsx("h3",{children:n}),e.jsx("p",{children:o}),e.jsxs("div",{className:"split",children:[e.jsx("pre",{children:e.jsx("code",{children:a})}),e.jsxs("div",{className:"exercise-output",children:[e.jsx("h4",{children:"Live Output"}),e.jsx(r,{})]})]})]},n))]}));
