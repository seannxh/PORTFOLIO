import Hero from './components/Hero'
import Experience from './components/Experience'
import Projects from './components/Projects'
import Skills from './components/Skills'
import Contact from './components/Contact'

export default function App() {
  return (
    <>
      <Hero />
      <main>
        <Experience />
        <Projects />
        <Skills />
      </main>
      <Contact />
    </>
  )
}
