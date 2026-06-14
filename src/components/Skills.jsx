import { useState } from 'react'
import { SKILLS } from '../data'

const CATS = ['All', ...Object.keys(SKILLS)]

export default function Skills() {
  const [active, setActive] = useState('All')

  const chips =
    active === 'All' ? Object.values(SKILLS).flat() : SKILLS[active] || []

  return (
    <div className="skills-section" id="skills">
      <div className="skills-inner">
        <p className="section-label reveal">What I work with</p>
        <h2 className="section-title reveal">
          Technical <span>Skills</span>
        </h2>

        <div className="skills-cats reveal">
          {CATS.map(cat => (
            <button
              key={cat}
              className={`skill-cat-btn${active === cat ? ' active' : ''}`}
              onClick={() => setActive(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="skills-grid reveal">
          {chips.map(s => (
            <div key={s} className="skill-chip">
              {s}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
