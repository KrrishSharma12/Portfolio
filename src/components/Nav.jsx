import { useState, useEffect } from 'react'

const LINKS = ['Home', 'About', 'Skills', 'Projects', 'Services', 'Contact']

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('home')
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 60)

      // active section tracking
      const sections = LINKS.map(l => l.toLowerCase())
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i])
        if (el && window.scrollY >= el.offsetTop - 120) {
          setActive(sections[i])
          break
        }
      }
    }
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleLink = (e, id) => {
    e.preventDefault()
    setMobileOpen(false)
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <>
      <nav className={`nav${scrolled ? ' scrolled' : ''}`}>
        <a href="#home" className="nav-logo" onClick={e => handleLink(e, 'home')}>
          Krish<span>.dev</span>
        </a>

        <ul className="nav-links">
          {LINKS.map(l => (
            <li key={l}>
              <a
                href={`#${l.toLowerCase()}`}
                className={active === l.toLowerCase() ? 'active' : ''}
                onClick={e => handleLink(e, l.toLowerCase())}
              >
                {l}
              </a>
            </li>
          ))}
        </ul>

        <a href="/assets/Resume.pdf" download className="btn-outline nav-resume">
          <i className="fa-solid fa-download" /> Resume
        </a>

        <button
          className="nav-hamburger"
          onClick={() => setMobileOpen(o => !o)}
          aria-label="Toggle menu"
        >
          <span />
          <span />
          <span />
        </button>
      </nav>

      <div className={`mobile-menu${mobileOpen ? ' open' : ''}`}>
        {LINKS.map(l => (
          <a
            key={l}
            href={`#${l.toLowerCase()}`}
            onClick={e => handleLink(e, l.toLowerCase())}
          >
            {l}
          </a>
        ))}
        <a href="/assets/Resume.pdf" download className="btn-primary" style={{ marginTop: '0.5rem' }}>
          <i className="fa-solid fa-download" /> Download Resume
        </a>
      </div>
    </>
  )
}
