import { MotionConfig } from 'framer-motion'
import Background from './components/Background'
import Nav from './components/Nav'
import Hero from './components/Hero'
import Chatbot from './components/Chatbot'
import { About, Work, Experience, Skills, Certifications, Contact, Footer } from './components/Sections'

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <Background />
      <Nav />
      <main>
        <Hero />
        <About />
        <Work />
        <Experience />
        <Skills />
        <Certifications />
        <Contact />
      </main>
      <Footer />
      <Chatbot />
    </MotionConfig>
  )
}
