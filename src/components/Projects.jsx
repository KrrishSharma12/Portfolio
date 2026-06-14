import { PROJECTS } from '../data'

const BADGE_CLASS = {
  Live: 'proj-badge live',
  'Team Project': 'proj-badge team',
  'AI-Powered': 'proj-badge',
  'Full Stack': 'proj-badge',
  'Real-Time': 'proj-badge',
  API: 'proj-badge live',
}

export default function Projects() {
  return (
    <section className="section" id="projects">
      <p className="section-label reveal">What I've built</p>
      <h2 className="section-title reveal">
        My <span>Projects</span>
      </h2>

      <div className="projects-grid">
        {PROJECTS.map((p, i) => (
          <div
            key={p.title}
            className="proj-card reveal"
            style={{ transitionDelay: `${i * 0.08}s` }}
          >
            <div className="proj-img-placeholder"><img src={p.img} alt="" /></div>
            <div className="proj-body">
              <div className="proj-badges">
                {p.badges.map(b => (
                  <span key={b} className={BADGE_CLASS[b] || 'proj-badge'}>
                    {b === 'Live' ? '🟢 ' : ''}{b}
                  </span>
                ))}
              </div>
              <h3 className="proj-title">{p.title}</h3>
              <p className="proj-desc">{p.desc}</p>
              <div className="proj-stack">
                {p.stack.map(s => (
                  <span key={s} className="stack-tag">
                    {s}
                  </span>
                ))}
              </div>
              <div className="proj-links">
                {p.links.map(l => (
                  <a
                    key={l.label}
                    href={l.url}
                    target="_blank"
                    rel="noreferrer"
                    className="proj-link"
                  >
                    <i className={l.icon} /> {l.label}
                  </a>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
