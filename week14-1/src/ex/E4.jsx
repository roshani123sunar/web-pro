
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
