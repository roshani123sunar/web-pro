
import { useEffect, useState } from 'react'

function ClockDemo({ onEvent }) {
  const [time, setTime] = useState(new Date())

  useEffect(() => {
    onEvent('Clock mounted.')

    const timer = setInterval(() => {
      setTime(new Date())
    }, 1000)

    return () => {
      clearInterval(timer)
      onEvent('Clock unmounted. Timer cleaned up.')
    }
  }, [])

  return (
    <div>
      <h4>Current time</h4>
      <p>{time.toLocaleTimeString()}</p>
      <p>The clock updates every second.</p>
    </div>
  )
}

export default function E1() {
  const [mounted, setMounted] = useState(false)
  const [events, setEvents] = useState([])

  function addEvent(message) {
    setEvents(previous => [
      `${new Date().toLocaleTimeString()} — ${message}`,
      ...previous
    ].slice(0, 5))
  }

  return (
    <section>
      <h4>Clock Component</h4>

      <button
        className="button"
        onClick={() => setMounted(value => !value)}
      >
        {mounted ? 'Unmount Clock' : 'Mount Clock'}
      </button>

      {mounted && <ClockDemo onEvent={addEvent} />}

      <h4>Event Log</h4>
      {events.length === 0 ? (
        <p>No events yet. Mount the clock to begin.</p>
      ) : (
        <ul>
          {events.map((event, index) => (
            <li key={index}>{event}</li>
          ))}
        </ul>
      )}
    </section>
  )
}
