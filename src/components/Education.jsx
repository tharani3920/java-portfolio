import Reveal from './Reveal'
import { education } from '../data'
export default function Education() {
  return (
    <section id="education" className="section"><Reveal className="container">
      <h2>Education</h2>
      <div className="grid grid--2">
        {education.map(e => (
          <article className="card" key={e.degree}>
            <h3>{e.degree}</h3><p>{e.school}</p><p className="muted">{e.year}</p>
          </article>
        ))}
      </div>
    </Reveal></section>
  )
}
