import { SERVICES } from '../data'

export default function Services() {
  return (
    <section className="section" id="services">
      <p className="section-label reveal">What I offer</p>
      <h2 className="section-title reveal">
        My <span>Services</span>
      </h2>

      <div className="services-grid">
        {SERVICES.map((s, i) => (
          <div
            key={s.title}
            className="service-card reveal"
            style={{ transitionDelay: `${i * 0.1}s` }}
          >
            <div className="service-icon">
              <i className={s.icon} />
            </div>
            <h3 className="service-title">{s.title}</h3>
            <p className="service-desc">{s.desc}</p>
            <ul className="service-list">
              {s.list.map(item => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}
