import React, { useEffect } from 'react'
import { motion } from 'framer-motion'
import Navbar from './components/Navbar'
import Home from './sections/Home'
import About from './sections/About'
import Skills from './sections/Skills'
import Projects from './sections/Projects'
import Certifications from './sections/Certifications'
import Contact from './sections/Contact'
import Footer from './sections/Footer'
import ParticlesBackground from './components/ParticlesBackground'
import CustomCursor from './components/CustomCursor'
import TargetCursor from './components/TargetCursor'
import Aurora from './components/Aurora'
import Lenis from 'lenis'

const App = () => {
  useEffect(() => {
    const lenis = new Lenis({
      lerp: 0.08,
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 1.5,
    })

    function raf(time) {
      lenis.raf(time)
      requestAnimationFrame(raf)
    }

    requestAnimationFrame(raf)

    return () => {
      lenis.destroy()
    }
  }, [])

  return (
    <div className='relative gradient text-white z-10'>
      <TargetCursor 
        targetSelector=".cursor-target"
        containerSelector=".beyond-coding-container"
        spinDuration={2}
        hideDefaultCursor={true}
        parallaxOn={true}
        hoverDuration={0.2}
      />
      <CustomCursor/>
      {/* <div style={{ width: '100%', height: '100vh', position: 'absolute' }}>
        <ParticlesBackground 
          mouseRepulsion={false}
          mouseInteraction
          density={0.7}
          glowIntensity={0.3}
          saturation={0}
          hueShift={140}
          twinkleIntensity={0.3}
          rotationSpeed={0.1}
          repulsionStrength={2}
          autoCenterRepulsion={0}
          starSpeed={0.2}
          speed={1}
        />
      </div> */}

      <Navbar />
      <Home />
      <About />

      {/* Sticky Aurora Background Section for Skills, Projects, and Certifications */}
      <div className="relative bg-black border-b border-white/5">
        {/* Aurora Background Layer */}
        <div className="absolute inset-0 pointer-events-none z-0">
          <div className="sticky top-0 w-full h-screen overflow-hidden">
            <Aurora
              colorStops={["#10b981", "#06b6d4", "#10b981"]}
              blend={0.5}
              amplitude={1.0}
              speed={1}
            />
          </div>
        </div>

        {/* Content wrapper to float over the fixed aurora layers */}
        <div className="relative z-10">
          <Skills />
          <Projects />
          <Certifications />
        </div>
      </div>

      <Contact />
      <Footer />
    </div>
  )
}

export default App