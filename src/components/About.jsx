import aboutImg from '/assets/aboutimg.png'

export default function About() {
  return (
    <section className="section" id="about">
      <p className="section-label reveal">Who I am</p>
      <h2 className="section-title reveal">
        About <span>Me</span>
      </h2>

      <div className="about-grid">
        <img
          src={aboutImg}
          alt="About Krish"
          className="about-img reveal-left"
        />

        <div className="reveal-right">
          <p className="about-text">
            I'm a 3rd-year Computer Science student at MVJ College of
            Engineering, Bengaluru (CGPA 8.77). I build things end-to-end —
            designing APIs, modeling databases, crafting React UIs, and
            shipping to production.
          </p>
          <p className="about-text">
            My edge: I integrate AI into real products using the Gemini API,
            and I've shipped a live payment-enabled platform (Swayam) as part
            of a team. Constantly learning backend systems, cloud, and scalable
            architecture.
          </p>

          <div className="about-stats">
            <div className="stat-card">
              <div className="stat-num">5+</div>
              <div className="stat-label">Projects Shipped</div>
            </div>
            <div className="stat-card">
              <div className="stat-num">8.77</div>
              <div className="stat-label">CGPA</div>
            </div>
            <div className="stat-card">
              <div className="stat-num">2×</div>
              <div className="stat-label">Hackathons</div>
            </div>
          </div>

          <div className="about-btns">
            <a href="/assets/Resume.pdf" download className="btn-primary">
              <i className="fa-solid fa-download" /> Resume
            </a>
            <a
              href="https://www.linkedin.com/in/krish-sharma-47126b325"
              target="_blank"
              rel="noreferrer"
              className="btn-outline"
            >
              <i className="fa-brands fa-linkedin-in" /> LinkedIn
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
