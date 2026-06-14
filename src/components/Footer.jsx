export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div>
          <div className="footer-logo">
            Krish<span>.dev</span>
          </div>
          <div className="footer-sub">Full Stack Developer · Bengaluru, India</div>
        </div>

        <p className="footer-copy">© {year} Krish Sharma. All rights reserved.</p>

        <div className="footer-socials">
          <a
            href="https://github.com/KrrishSharma12"
            target="_blank"
            rel="noreferrer"
            className="footer-soc"
            aria-label="GitHub"
          >
            <i className="fa-brands fa-github" />
          </a>
          <a
            href="https://www.linkedin.com/in/krish-sharma-47126b325"
            target="_blank"
            rel="noreferrer"
            className="footer-soc"
            aria-label="LinkedIn"
          >
            <i className="fa-brands fa-linkedin-in" />
          </a>
          <a
            href="https://www.instagram.com/krishsharma1373/"
            target="_blank"
            rel="noreferrer"
            className="footer-soc"
            aria-label="Instagram"
          >
            <i className="fa-brands fa-instagram" />
          </a>
        </div>
      </div>
    </footer>
  )
}
