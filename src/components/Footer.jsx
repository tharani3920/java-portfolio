import { profile } from '../data'
export default function Footer() {
  return (
    <footer className="footer"><div className="container footer__inner">
      <p>© {new Date().getFullYear()} {profile.name}. All rights reserved.</p>
      <p className="footer__social">
        <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
        <a href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
        <a href={`mailto:${profile.email}`}>Email</a>
      </p>
      <button className="btn btn--ghost btn--small" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>Back to top</button>
    </div></footer>
  )
}
