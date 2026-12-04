import { useState } from 'react'
import Reveal from './Reveal'
import { profile } from '../data'
const empty = { name: '', email: '', subject: '', message: '' }
function validate(v) {
  const e = {}
  if (!v.name.trim()) e.name = 'Enter your name.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email)) e.email = 'Enter a valid email address.'
  if (!v.subject.trim()) e.subject = 'Enter a subject.'
  if (v.message.trim().length < 10) e.message = 'Write at least 10 characters.'
  return e
}
export default function Contact() {
  const [v, setV] = useState(empty)
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)
  const change = k => ev => { setV({ ...v, [k]: ev.target.value }); setSent(false) }
  const submit = ev => {
    ev.preventDefault()
    const e = validate(v); setErrors(e)
    if (!Object.keys(e).length) { setSent(true); setV(empty) } // TODO: connect a backend or email service here
  }
  const field = (k, label, tag = 'input', props = {}) => {
    const Tag = tag
    return (
      <div className="field">
        <label htmlFor={k}>{label}</label>
        <Tag id={k} value={v[k]} onChange={change(k)} aria-invalid={!!errors[k]} aria-describedby={errors[k] ? `${k}-err` : undefined} {...props} />
        {errors[k] && <p className="field__error" id={`${k}-err`}>{errors[k]}</p>}
      </div>
    )
  }
  return (
    <section id="contact" className="section section--alt"><Reveal className="container">
      <h2>Contact</h2>
      <div className="contact">
        <form onSubmit={submit} noValidate>
          {field('name', 'Name', 'input', { autoComplete: 'name' })}
          {field('email', 'Email', 'input', { type: 'email', autoComplete: 'email' })}
          {field('subject', 'Subject')}
          {field('message', 'Message', 'textarea', { rows: 5 })}
          <button className="btn" type="submit">Send message</button>
          <p className="form__status" role="status">{sent && 'Message ready. Connect a backend to deliver it.'}</p>
        </form>
        <ul className="contact__links">
          <li><span>Email</span><a href={`mailto:${profile.email}`}>{profile.email}</a></li>
          <li><span>LinkedIn</span><a href={profile.linkedin} target="_blank" rel="noreferrer">{profile.linkedin.replace('https://', '')}</a></li>
          <li><span>GitHub</span><a href={profile.github} target="_blank" rel="noreferrer">{profile.github.replace('https://', '')}</a></li>
        </ul>
      </div>
    </Reveal></section>
  )
}
