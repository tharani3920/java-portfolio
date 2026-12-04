import Reveal from './Reveal'
import { skills } from '../data'
export default function Skills() {
  return (
    <section id="skills" className="section section--alt"><Reveal className="container">
      <h2>Technical skills</h2>
      <div className="grid grid--3">
        {Object.entries(skills).map(([cat, items]) => (
          <article className="card" key={cat}>
            <h3>{cat}</h3>
            <ul className="badges">{items.map(s => <li key={s}>{s}</li>)}</ul>
          </article>
        ))}
      </div>
    </Reveal></section>
  )
}
