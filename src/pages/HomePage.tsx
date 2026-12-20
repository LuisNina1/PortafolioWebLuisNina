import { profile } from '../data/profile'
import { useDocumentMeta } from '../hooks/useDocumentMeta'
import About from '../components/sections/About'
import Contact from '../components/sections/Contact'
import Experience from '../components/sections/Experience'
import Hero from '../components/sections/Hero'
import Projects from '../components/sections/Projects'
import Skills from '../components/sections/Skills'

function HomePage() {
  useDocumentMeta({
    title: `${profile.name} — ${profile.role}`,
    description: profile.tagline,
  })

  return (
    <>
      <Hero />
      <About />
      <Projects />
      <Skills />
      <Experience />
      <Contact />
    </>
  )
}

export default HomePage
