
import { useState } from 'react'
import useFetch from '../hooks/useFetch'

export default function Explorer() {
  const [username, setUsername] = useState('')
  const [searchName, setSearchName] = useState('')
  const [language, setLanguage] = useState('All')

  const url = searchName
    ? `https://api.github.com/users/${encodeURIComponent(searchName)}/repos?sort=updated&per_page=10`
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
