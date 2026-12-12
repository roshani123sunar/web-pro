import { useEffect, useState } from 'react'

// Saves responses so going back does not spend GitHub's 60 requests per hour
const cache = new Map()

export default function useFetch(url) {
  const [state, setState] = useState({})

  useEffect(() => {
    if (!url || cache.has(url)) return
    const controller = new AbortController()
    setState({})
    fetch(url, { signal: controller.signal })
      .then(res => {
        if (res.status === 403 || res.status === 429) throw new Error('GitHub rate limit reached. Please try again later.')
        if (!res.ok) throw new Error(`Request failed (${res.status})`)
        return res.json()
      })
      .then(data => { cache.set(url, data); setState({ url, data }) })
      .catch(err => { if (err.name !== 'AbortError') setState({ url, error: err.message }) })
    return () => controller.abort()
  }, [url])

  if (cache.has(url)) return { data: cache.get(url), loading: false, error: null }
  const current = state.url === url
  return { data: null, loading: !current, error: current ? state.error : null }
}
