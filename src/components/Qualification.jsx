import { QUALIFICATION } from '../data'

export default function Qualification() {
  return (
    <div className="qual-section" id="qualification">
      <div className="qual-inner">
        <p className="section-label reveal">My journey</p>
        <h2 className="section-title reveal">
          Qualification <span>&amp; Experience</span>
        </h2>

        <div className="qual-timeline">
          {QUALIFICATION.map((item, i) => (
            <div
              key={item.title}
              className="qual-item reveal"
              style={{ transitionDelay: `${i * 0.1}s` }}
            >
              <div className="qual-dot" />
              <div className="qual-date">{item.date}</div>
              <div className="qual-title">{item.title}</div>
              <div className="qual-sub">{item.sub}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
