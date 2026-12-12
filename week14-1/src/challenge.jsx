import { useState } from 'react'
import { createRoot } from 'react-dom/client'
import { HashRouter } from 'react-router-dom'
import useFetch from './hooks/useFetch'
import { API, USER } from './github'
import ProjectCard from './ProjectCard'
import { Spinner, ErrorMessage } from './Status'
import './portfolio.css'

function ProjectList({ username }) {
  const { data: repos, loading, error } = useFetch(`${API}/users/${encodeURIComponent(username)}/repos`)
  if (loading) return <Spinner />
  if (error) return <ErrorMessage message={error} />
  if (!repos.length) return <p className="status">This user has no public repositories.</p>
  return <div className="cards">{repos.map(r => <ProjectCard key={r.id} repo={r} detail={false} />)}</div>
}

function Challenge() {
  const [username, setUsername] = useState(USER)
  function search(e) {
    e.preventDefault()
    const value = new FormData(e.target).get('username').trim()
    if (value) setUsername(value)
  }
  return (
    <main className="container">
      <p><a href="../">Back to Week 14-1</a></p>
      <div className="section-heading"><h2>Three-state fetch</h2><p>Loading, error and data. Try a wrong username to see the error.</p></div>
      <form onSubmit={search}>
        <label>GitHub username<input name="username" defaultValue={USER} /></label>
        <button className="button">Show repositories</button>
      </form>
      <section><ProjectList username={username} /></section>
    </main>
  )
}

createRoot(document.getElementById('root')).render(<HashRouter><Challenge /></HashRouter>)
