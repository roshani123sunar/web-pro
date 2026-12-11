import { useParams, useNavigate } from 'react-router-dom'
import { projects } from '../data'
import NotFound from './NotFound'
export default function ProjectDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const p = projects.find(x => x.id === id)
  if (!p) return <NotFound />
  return (
    <article className="container about-card">
      <h1>{p.title}</h1>
      <p>{p.about}</p>
      <p>Built with {p.tech}. <a href={p.link}>Open the project</a></p>
      <button className="button" onClick={() => navigate(-1)}>Back</button>
    </article>
  )
}
