import { useEffect } from 'react'
import Nav from './components/Nav'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Services from './components/Services'
import Qualification from './components/Qualification'
import Contact from './components/Contact'
import Footer from './components/Footer'
import ScrollUp from './components/ScrollUp'

function useReveal() {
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

    const refresh = () => {
      document
        .querySelectorAll('.reveal, .reveal-left, .reveal-right')
        .forEach(el => observer.observe(el))
    }

    // run on mount and after small delay (for dynamic content)
    refresh()
    const t = setTimeout(refresh, 300)
    return () => {
      clearTimeout(t)
      observer.disconnect()
    }
  }, [])
}

export default function App() {
  useReveal()

  return (
    <>
      <Nav />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Services />
        <Qualification />
        <Contact />
      </main>
      <Footer />
      <ScrollUp />
    </>
  )
}
