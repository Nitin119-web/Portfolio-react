import React, { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const Navbar = () => {
  const [activeSection, setActiveSection] = useState('home')
  const [isOpen, setIsOpen] = useState(false)
  const isProgrammaticScroll = useRef(false)
  const scrollTimeout = useRef(null)

  const navItems = [
    { label: 'Home', id: 'home' },
    { label: 'About', id: 'about' },
    { label: 'Skills', id: 'skills' },
    { label: 'Projects', id: 'projects' },
    { label: 'Certifications', id: 'certifications' },
    { label: 'Contact', id: 'contact' },
  ]

  // Highlight active section on scroll (HMR-safe scroll tracker)
  useEffect(() => {
    const handleScroll = () => {
      // Block updates if we are currently scrolling via a programmatic navigation link click
      if (isProgrammaticScroll.current) return

      const scrollPosition = window.scrollY + window.innerHeight * 0.4
      let currentSection = 'home'

      for (const item of navItems) {
        const element = document.getElementById(item.id)
        if (element) {
          const rect = element.getBoundingClientRect()
          const top = rect.top + window.scrollY
          const bottom = top + rect.height
          
          if (scrollPosition >= top && scrollPosition < bottom) {
            currentSection = item.id
            break
          }
        }
      }

      if (currentSection !== activeSection) {
        setActiveSection(currentSection)
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    // Initial call to set active section
    handleScroll()

    return () => {
      window.removeEventListener('scroll', handleScroll)
      if (scrollTimeout.current) clearTimeout(scrollTimeout.current)
    }
  }, [activeSection])

  const handleLinkClick = (e, id) => {
    e.preventDefault()
    const element = document.getElementById(id)
    if (element) {
      isProgrammaticScroll.current = true
      setActiveSection(id)
      setIsOpen(false)

      const offset = 80
      const bodyRect = document.body.getBoundingClientRect().top
      const elementRect = element.getBoundingClientRect().top
      const elementPosition = elementRect - bodyRect
      const offsetPosition = elementPosition - offset

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      })

      if (scrollTimeout.current) clearTimeout(scrollTimeout.current)
      
      // Disable scroll tracking lock after smooth scroll completes (approx 850ms)
      scrollTimeout.current = setTimeout(() => {
        isProgrammaticScroll.current = false
      }, 850)
    }
  }

  return (
    <div className="fixed top-0 left-0 right-0 z-50 flex justify-center w-full px-4 pt-4">
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        className="w-full max-w-7xl rounded-full border border-white/10 bg-black/60 backdrop-blur-xl px-8 py-3 shadow-[0_10px_30px_rgba(0,0,0,0.5)] relative will-change-transform"
      >
        <div className="flex items-center justify-between">
          {/* Logo / Branding */}
          <a
            href="#home"
            onClick={(e) => handleLinkClick(e, 'home')}
            className="flex items-center gap-3 font-bold text-lg tracking-wider text-white select-none group"
          >
            <motion.div
              animate={{
                y: [0, -3, 0],
              }}
              whileHover={{ 
                scale: 1.15, 
                transition: { type: "spring", stiffness: 400, damping: 10 }
              }}
              transition={{
                duration: 3.5,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="relative flex items-center justify-center w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/30 shadow-[0_0_12px_rgba(16,185,129,0.15)] group-hover:border-cyan-500/30 group-hover:shadow-[0_0_12px_rgba(6,182,212,0.15)] transition-all duration-500 overflow-hidden"
            >
              {/* Background breathing pulse */}
              <motion.div
                className="absolute inset-0 bg-emerald-400/20"
                animate={{
                  opacity: [0.2, 0.5, 0.2],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="w-4.5 h-4.5 text-emerald-400 group-hover:text-cyan-400 transition-colors duration-500 relative z-10"
              >
                {/* Left bracket < */}
                <motion.polyline
                  points="8 6 2 12 8 18"
                  animate={{
                    x: [0, -2.5, 0]
                  }}
                  transition={{
                    duration: 3.5,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                />
                {/* Right bracket > */}
                <motion.polyline
                  points="16 18 22 12 16 6"
                  animate={{
                    x: [0, 2.5, 0]
                  }}
                  transition={{
                    duration: 3.5,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                />
              </svg>
            </motion.div>
            <span className="font-extrabold bg-gradient-to-r from-white via-neutral-100 to-neutral-400 bg-clip-text text-transparent group-hover:from-emerald-400 group-hover:to-cyan-400 transition-all duration-500">
              NITIN.DEV
            </span>
          </a> 

          {/* Desktop Nav Items */}
          <nav className="hidden md:flex items-center gap-1.5 lg:gap-3">
            {navItems.map((item) => {
              const isActive = activeSection === item.id
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => handleLinkClick(e, item.id)}
                  className={`relative px-4 py-2 text-xs font-semibold tracking-widest uppercase transition-colors duration-300 ${
                    isActive ? 'text-emerald-400' : 'text-neutral-400 hover:text-white'
                  }`}
                >
                  <span className="relative z-10">{item.label}</span>
                  {isActive && (
                    <motion.div
                      layoutId="activeSectionIndicator"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      className="absolute bottom-0 left-2 right-2 h-[2.5px] rounded-full bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400 shadow-[0_0_8px_rgba(52,211,153,0.8)] overflow-hidden origin-center"
                    >
                      {/* Shining effect running across the line */}
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/80 to-transparent -translate-x-full animate-shine" />
                    </motion.div>
                  )}
                </a>
              )
            })}
          </nav>

          {/* Desktop CTA / Action button */}
          <div className="hidden md:block">
            <motion.a
              href="#contact"
              onClick={(e) => handleLinkClick(e, 'contact')}
              initial="initial"
              whileHover="hover"
              whileTap="tap"
              className="relative inline-block border-2 border-emerald-400 bg-transparent text-white font-bold tracking-wider text-[11px] px-6 py-2.5 rounded-none select-none text-center cursor-pointer"
            >
              {/* Hover Background overlay */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-emerald-400 to-cyan-400 -z-10"
                initial={{ opacity: 0 }}
                variants={{
                  hover: { opacity: 1 }
                }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              />

              {/* Left horizontal line */}
              <motion.span
                className="absolute left-4 top-1/2 -translate-y-1/2 h-[2px]"
                variants={{
                  initial: { width: "20px", backgroundColor: "#34d399" },
                  hover: { width: "14px", backgroundColor: "#000000" }
                }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              />
              
              {/* The Text */}
              <motion.span
                className="text-[11px] font-bold uppercase tracking-widest block text-left"
                variants={{
                  initial: { color: "#34d399", paddingLeft: "20px" },
                  hover: { color: "#000000", paddingLeft: "14px" }
                }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              >
                Hire Me
              </motion.span>

              {/* Top Key Gap */}
              <motion.span
                className="absolute top-[-2px] h-[2px] bg-black"
                variants={{
                  initial: { width: "20px", left: "12px" },
                  hover: { width: "0px", left: "-2px" }
                }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              />

              {/* Bottom Key 1 Gap */}
              <motion.span
                className="absolute bottom-[-2px] h-[2px] bg-black"
                variants={{
                  initial: { width: "20px", right: "24px" },
                  hover: { width: "0px", right: "0px" }
                }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              />

              {/* Bottom Key 2 Gap */}
              <motion.span
                className="absolute bottom-[-2px] h-[2px] bg-black"
                variants={{
                  initial: { width: "8px", right: "10px" },
                  hover: { width: "0px", right: "0px" }
                }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              />
            </motion.a>
          </div>

          {/* Mobile Menu Toggle */}
          <motion.button
            onClick={() => setIsOpen(!isOpen)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex flex-col justify-center items-center w-10 h-10 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 transition-colors focus:outline-none md:hidden z-50 cursor-pointer"
            aria-label="Toggle menu"
          >
            <div className="w-5 h-3 flex flex-col justify-between items-center relative">
              <motion.span
                animate={isOpen ? { rotate: 45, y: 5 } : { rotate: 0, y: 0 }}
                transition={{ duration: 0.3, ease: "easeInOut" }}
                className="w-5 h-[1.5px] bg-white rounded-full origin-center"
              />
              <motion.span
                animate={isOpen ? { opacity: 0 } : { opacity: 1 }}
                transition={{ duration: 0.2, ease: "easeInOut" }}
                className="w-5 h-[1.5px] bg-white rounded-full"
              />
              <motion.span
                animate={isOpen ? { rotate: -45, y: -5.5 } : { rotate: 0, y: 0 }}
                transition={{ duration: 0.3, ease: "easeInOut" }}
                className="w-5 h-[1.5px] bg-white rounded-full origin-center"
              />
            </div>
          </motion.button>
        </div>

        {/* Mobile Dropdown Menu */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, y: -20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.95 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="absolute top-[calc(100%+12px)] left-0 right-0 mx-0 rounded-3xl border border-white/10 bg-black/90 backdrop-blur-2xl p-6 shadow-[0_20px_50px_rgba(0,0,0,0.8)] md:hidden overflow-hidden"
            >
              {/* Background ambient glow in mobile dropdown */}
              <div className="absolute top-0 right-0 w-24 h-24 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none will-change-transform transform-gpu" />
              <div className="absolute bottom-0 left-0 w-24 h-24 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none will-change-transform transform-gpu" />

              <div className="relative flex flex-col gap-3">
                {navItems.map((item) => {
                  const isActive = activeSection === item.id
                  return (
                    <a
                      key={item.id}
                      href={`#${item.id}`}
                      onClick={(e) => handleLinkClick(e, item.id)}
                      className={`flex items-center justify-between text-sm font-semibold tracking-widest uppercase py-3 px-4 rounded-xl transition-all ${
                        isActive
                          ? 'text-emerald-400 bg-emerald-500/10 border-l-2 border-emerald-400'
                          : 'text-neutral-400 hover:text-white hover:bg-white/5 border-l-2 border-transparent'
                      }`}
                    >
                      <span>{item.label}</span>
                      {isActive && (
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shadow-[0_0_6px_#10b981]" />
                      )}
                    </a>
                  )
                })}
                <hr className="border-white/10 my-1" />
                <motion.a
                  href="#contact"
                  onClick={(e) => handleLinkClick(e, 'contact')}
                  whileHover={{ 
                    scale: 1.02,
                    boxShadow: "0px 8px 25px rgba(16, 185, 129, 0.45)",
                  }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ type: "spring", stiffness: 400, damping: 15 }}
                  className="flex items-center justify-center py-3.5 rounded-xl bg-gradient-to-r from-emerald-500 to-cyan-500 text-white text-xs font-bold tracking-widest uppercase shadow-[0_4px_20px_rgba(16,185,129,0.25)] cursor-pointer"
                >
                  Hire Me
                </motion.a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>
    </div>
  )
}

export default Navbar