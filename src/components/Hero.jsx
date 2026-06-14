import useTyped from '../hooks/useTyped'
import { TYPED_STRINGS } from '../data'
import profileImg from '/assets/Profile.jpg'

export default function Hero() {
  const typed = useTyped(TYPED_STRINGS)

  return (
    <section className="hero" id="home">
      <div className="hero-bg" />
      <div className="hero-grid">
        {/* Left */}
        <div>
          <p className="hero-eyebrow">
            Available for internships · Bengaluru, India
          </p>
          <h1 className="hero-name">
            Hi, I am{' '}
            <span className="gradient">Krish Sharma</span>
          </h1>
          <div className="hero-typed">
            {typed}
            <span className="hero-cursor" />
          </div>
          <p className="hero-desc">
            CS undergrad building full-stack &amp; AI-powered web apps — from
            database design and Node.js APIs to React UIs and cloud deployment.
          </p>
          <div className="hero-btns">
            <a href="#projects" className="btn-primary">
              View Projects <i className="fa-solid fa-arrow-right" />
            </a>
            <a href="#contact" className="btn-outline">
              Contact Me
            </a>
          </div>
          <div className="hero-socials">
            <a
              href="https://github.com/KrrishSharma12"
              target="_blank"
              rel="noreferrer"
              className="hero-social"
              aria-label="GitHub"
            >
              <i className="fa-brands fa-github" />
            </a>
            <a
              href="https://www.linkedin.com/in/krish-sharma-47126b325"
              target="_blank"
              rel="noreferrer"
              className="hero-social"
              aria-label="LinkedIn"
            >
              <i className="fa-brands fa-linkedin-in" />
            </a>
            <a
              href="https://www.instagram.com/krishsharma1373/"
              target="_blank"
              rel="noreferrer"
              className="hero-social"
              aria-label="Instagram"
            >
              <i className="fa-brands fa-instagram" />
            </a>
          </div>
        </div>

        {/* Right — profile image */}
        <div className="hero-img-wrap">
          <div className="hero-img-ring">
            <img src={profileImg} alt="Krish Sharma" />
          </div>
        </div>
      </div>
    </section>
  )
}
