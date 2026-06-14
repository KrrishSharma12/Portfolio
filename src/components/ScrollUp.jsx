import { useState, useEffect } from 'react'

export default function ScrollUp() {
  const [show, setShow] = useState(false)

  useEffect(() => {
    const fn = () => setShow(window.scrollY > 400)
    window.addEventListener('scroll', fn)
    return () => window.removeEventListener('scroll', fn)
  }, [])

  return (
    <a href="#home" className={`scrollup${show ? ' show' : ''}`} aria-label="Back to top">
      <i className="fa-solid fa-arrow-up" />
    </a>
  )
}
