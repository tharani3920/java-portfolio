import Reveal from './Reveal'
import { experience } from '../data'
export default function Experience() {
  return (
    <section id="experience" className="section"><Reveal className="container">
      <h2>Professional experience</h2>
      <ol className="timeline">
        {experience.map(j => (
          <li key={j.company} className="timeline__item">
            <p className="timeline__period">{j.period}</p>
            <h3>{j.role} <span>at {j.company}</span></h3>
            <h4>Responsibilities</h4><ul>{j.duties.map(d => <li key={d}>{d}</li>)}</ul>
            <h4>Key achievements</h4><ul>{j.wins.map(d => <li key={d}>{d}</li>)}</ul>
            <ul className="badges">{j.tech.map(t => <li key={t}>{t}</li>)}</ul>
          </li>
        ))}
      </ol>
    </Reveal></section>
  )
}
