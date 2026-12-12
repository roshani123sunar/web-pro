import { Link } from 'react-router-dom'

export default function ProjectCard({ repo, detail = true }) {
  return (
    <article className="small-card">
      <h3>{detail ? <Link to={`/projects/${repo.name}`}>{repo.name}</Link> : repo.name}</h3>
      <p>{repo.description || 'No description yet.'}</p>
      <div className="chips">
        {repo.language && <span>{repo.language}</span>}
        {repo.topics?.map(t => <span key={t}>#{t}</span>)}
      </div>
      <p>★ {repo.stargazers_count} stars, {repo.forks_count} forks</p>
      <p>
        <a href={repo.html_url}>GitHub</a>
        {repo.homepage && <> | <a href={repo.homepage}>Live demo</a></>}
      </p>
    </article>
  )
}
