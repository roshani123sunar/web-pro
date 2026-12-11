import { useState } from 'react'
import { Link } from 'react-router-dom'
import { projects } from '../data'
export default function Projects() {
  const [tech, setTech] = useState('All')
  const shown = projects.filter(p => tech === 'All' || p.tech === tech)
  return (
    <section><div className="container">
      <div className="section-heading"><h2>My Projects</h2></div>
      {['All', ...new Set(projects.map(p => p.tech))].map(t => <button className="button" key={t} aria-pressed={t === tech} onClick={() => setTech(t)}>{t}</button>)}
      <div className="cards">
        {shown.map(p => <Link className="small-card" key={p.id} to={`/projects/${p.id}`}><h2>{p.title}</h2>{p.tech}</Link>)}
      </div>
    </div></section>
  )
}
