
import { useState } from 'react'
import useFetch from '../hooks/useFetch'

export default function E2() {
  const [postId, setPostId] = useState(1)

  const { data, loading, error } = useFetch(
    `https://jsonplaceholder.typicode.com/posts/${postId}`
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
            {id === 9999 ? 'Missing Post' : `Post ${id}`}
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
