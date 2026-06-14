import { useEffect } from 'react'

export default function useReveal() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
          }
        })
      },
      { threshold: 0.1 }
    )

    const selectors = ['.reveal', '.reveal-left', '.reveal-right']
    selectors.forEach(sel => {
      document.querySelectorAll(sel).forEach(el => observer.observe(el))
    })

    return () => observer.disconnect()
  }, [])
}
