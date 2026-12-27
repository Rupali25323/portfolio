import React from 'react'
import { MotionConfig } from 'framer-motion'
import Navbar from './components/Navbar'
import Home from './components/Home/Home'
import About from './components/About/About'
import Projects from './components/Projects/Projects'
import Contact from './components/Contact/Contact'
import Footer from './components/Footer'

const App = () => {
  return (
    <MotionConfig reducedMotion="user">
      <div className="bg-[#050814] text-white min-h-screen w-full overflow-x-hidden">
        <a className="skip-link" href="#main-content">Skip to content</a>
        <Navbar />
        <main id="main-content">
          <Home />
          <About />
          <Projects />
          <Contact />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  )
}

export default App
