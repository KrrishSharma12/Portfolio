import { CONTACT } from '../data'
import contactImg from '/assets/contactme.png'

export default function Contact() {
  return (
    <section className="section" id="contact">
      <p className="section-label reveal">Get in touch</p>
      <h2 className="section-title reveal">
        Contact <span>Me</span>
      </h2>

      <div className="contact-grid">
        <div className="reveal-left">
          {CONTACT.map(c => (
            <a
              key={c.label}
              href={c.href}
              target={c.href.startsWith('http') ? '_blank' : '_self'}
              rel="noreferrer"
              className="contact-info-item"
            >
              <div className="contact-icon">
                <i className={c.icon} />
              </div>
              <div>
                <div className="contact-label">{c.label}</div>
                <div className="contact-value">{c.value}</div>
              </div>
            </a>
          ))}

          <div className="contact-cta">
            <h3>Open to Internships</h3>
            <p>
              Looking for Software Engineer / Full Stack / Backend internship
              roles. Happy to connect!
            </p>
            <a href="mailto:krishsharma1842@gmail.com" className="btn-primary">
              Say Hello <i className="fa-regular fa-paper-plane" />
            </a>
          </div>
        </div>

        <div className="reveal-right">
          <img src={contactImg} alt="Contact" className="contact-img" />
        </div>
      </div>
    </section>
  )
}
