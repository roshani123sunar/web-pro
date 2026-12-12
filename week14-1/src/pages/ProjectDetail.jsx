import { Link, useParams } from 'react-router-dom'
import useFetch from '../hooks/useFetch'
import { API, USER } from '../github'
import { Spinner, ErrorMessage } from '../Status'

export default function ProjectDetail() {
  const { name } = useParams()
  const base = `${API}/repos/${USER}/${name}`
  const repo = useFetch(base)
  const commits = useFetch(`${base}/commits?per_page=3`)
  if (repo.loading) return <Spinner />
  if (repo.error) return <ErrorMessage message={repo.error} />
  const r = repo.data
  return (
    <section><article className="container about-card">
      <h2>{r.name}</h2>
      <p>{r.description || 'No description yet.'}</p>
      <p>{r.language || 'No main language'}: {r.stargazers_count} stars, {r.forks_count} forks</p>
      <p><a href={r.html_url}>View on GitHub</a></p>
      <h3>Last 3 commits</h3>
      {commits.loading && <Spinner />}
      {commits.error && <ErrorMessage message={commits.error} />}
      <ul className="commits">
        {commits.data?.map(c => <li key={c.sha}><code>{c.sha.slice(0, 7)}</code> {c.commit.message.split('\n')[0]}</li>)}
      </ul>
      <Link className="button" to="/projects">Back to projects</Link>
    </article></section>
  )
}
