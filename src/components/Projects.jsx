import Reveal from './Reveal'
import { projects } from '../data'
export default function Projects() {
  return (
    <section id="projects" className="section section--alt"><Reveal className="container">
      <h2>Projects</h2>
      <div className="grid grid--3">
        {projects.map(p => (
          <article className="card project" key={p.title}>
            <h3>{p.title}</h3>
            <p>{p.desc}</p>
            <ul className="project__features">{p.features.map(f => <li key={f}>{f}</li>)}</ul>
            <ul className="badges">{p.tech.map(t => <li key={t}>{t}</li>)}</ul>
            <div className="project__links">
              <a href={p.github} target="_blank" rel="noreferrer">GitHub</a>
              <a href={p.demo} target="_blank" rel="noreferrer">Live demo</a>
            </div>
          </article>
        ))}
      </div>
    </Reveal></section>
  )
}
