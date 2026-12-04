import { useEffect, useState } from 'react'
import { profile } from '../data'
const links = ['home', 'about', 'skills', 'experience', 'projects', 'education', 'contact']
export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('home')
  useEffect(() => {
    const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && setActive(e.target.id)), { rootMargin: '-45% 0px -50% 0px' })
    links.forEach(id => { const el = document.getElementById(id); el && io.observe(el) })
    return () => io.disconnect()
  }, [])
  return (
    <header className="navbar">
      <nav className="navbar__inner" aria-label="Primary">
        <a href="#home" className="navbar__logo">{profile.name}</a>
        <button className="navbar__toggle" aria-expanded={open} aria-label="Toggle menu" onClick={() => setOpen(!open)}>
          <span /><span /><span />
        </button>
        <ul className={`navbar__links ${open ? 'is-open' : ''}`}>
          {links.map(id => (
            <li key={id}><a href={`#${id}`} className={active === id ? 'is-active' : ''} aria-current={active === id ? 'page' : undefined} onClick={() => setOpen(false)}>{id[0].toUpperCase() + id.slice(1)}</a></li>
          ))}
          <li><a className="btn btn--small" href={profile.resume} download>Download resume</a></li>
        </ul>
      </nav>
    </header>
  )
}
