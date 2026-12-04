import Reveal from './Reveal'
import { about, profile } from '../data'
export default function About() {
  return (
    <section id="about" className="section"><Reveal className="container">
      <h2>About me</h2>
      <div className="about">
        <div>
          <p>{about.summary}</p>
          <p>{about.background}</p>
          <p className="about__years"><strong>{profile.years}</strong> years of professional experience</p>
        </div>
        <div className="about__lists">
          <h3>Strengths</h3><ul>{about.strengths.map(s => <li key={s}>{s}</li>)}</ul>
          <h3>Achievements</h3><ul>{about.achievements.map(s => <li key={s}>{s}</li>)}</ul>
        </div>
      </div>
    </Reveal></section>
  )
}
