import { MotionConfig } from 'framer-motion'
import Background from './components/Background'
import Nav from './components/Nav'
import Hero from './components/Hero'
import { Marquee, About, Work, Experience, Skills, Contact, Footer } from './components/Sections'

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <Background />
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <About />
        <Work />
        <Experience />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </MotionConfig>
  )
}
