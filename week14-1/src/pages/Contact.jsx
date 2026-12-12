import { useState } from 'react'
const empty = { name: '', email: '', message: '' }
export default function Contact() {
  const [form, setForm] = useState(empty)
  const [errors, setErrors] = useState({})
  const [thanks, setThanks] = useState('')
  const change = e => { setForm({ ...form, [e.target.name]: e.target.value }); setThanks('') }
  function submit(e) {
    e.preventDefault()
    const found = {}
    if (!form.name.trim()) found.name = 'Enter your name.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) found.email = 'Enter a valid email.'
    if (!form.message.trim()) found.message = 'Write a message.'
    setErrors(found)
    if (Object.keys(found).length) return
    console.log(form)
    setThanks(`Thank you, ${form.name}! Your message was logged (demo only).`)
    setForm(empty)
  }
  return (
    <section><form onSubmit={submit} noValidate>
      <h1>Contact</h1>
      {Object.keys(empty).map(key => {
        const Field = key === 'message' ? 'textarea' : 'input'
        return (
          <label key={key}>{key[0].toUpperCase() + key.slice(1)}
            <Field name={key} value={form[key]} onChange={change} />
            <span className="error">{errors[key]}</span>
          </label>
        )
      })}
      <button className="button">Send message</button>
      <p role="status">{thanks}</p>
    </form></section>
  )
}
