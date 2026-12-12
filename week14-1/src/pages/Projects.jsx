import { useState } from 'react'
import useFetch from '../hooks/useFetch'
import { API, USER } from '../github'
import ProjectCard from '../ProjectCard'
import { Spinner, ErrorMessage } from '../Status'

export default function Projects() {
  const [language, setLanguage] = useState('All')
  const { data: repos, loading, error } = useFetch(`${API}/users/${USER}/repos?sort=updated&per_page=10`)
  if (loading) return <Spinner />
  if (error) return <ErrorMessage message={error} />
  const shown = repos.filter(r => language === 'All' || r.language === language)
  return (
    <section><div className="container">
      <div className="section-heading"><h2>My Projects</h2></div>
      <div className="filters">
        {['All', 'JavaScript', 'CSS', 'Python', 'HTML'].map(l =>
          <button className="button" key={l} aria-pressed={l === language} onClick={() => setLanguage(l)}>{l}</button>)}
      </div>
      <div className="cards">{shown.map(r => <ProjectCard key={r.id} repo={r} />)}</div>
      {!shown.length && <p className="status">No {language} projects yet. Choose another language.</p>}
    </div></section>
  )
}
