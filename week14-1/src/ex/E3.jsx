
import { useState } from 'react'

export default function E3() {
  const [result, setResult] = useState('')
  const [loading, setLoading] = useState(false)

  async function compare() {
    setLoading(true)
    setResult('')

    try {
      const response = await fetch(
        'https://jsonplaceholder.typicode.com/users/1'
      )

      if (!response.ok) {
        throw new Error(`Request failed: ${response.status}`)
      }

      const pending = response.json()

      const text = JSON.stringify({
        name: 'Roshani',
        university: 'Gachon University'
      })

      const parsed = JSON.parse(text)
      const fromResponse = await pending

      setResult(
        `JSON.parse(): ${parsed.name}\n\n` +
        `res.json() initially returns a Promise: ${pending instanceof Promise}\n\n` +
        `After awaiting res.json(): ${fromResponse.name}\n\n` +
        `Both methods give us JavaScript objects, but they work differently.`
      )
    } catch (error) {
      setResult(error.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <section>
      <h4>JSON Parsing Comparison</h4>

      <button
        className="button"
        onClick={compare}
        disabled={loading}
      >
        {loading ? 'Fetching...' : 'Compare Methods'}
      </button>

      {result && (
        <pre className="result-output">
          {result}
        </pre>
      )}
    </section>
  )
}
