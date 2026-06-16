import React, { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FaGithub, FaExternalLinkAlt, FaChevronLeft, FaChevronRight } from 'react-icons/fa'

// Import project screenshots from assets
import astraImg from '../assets/Astra.jpeg'
import w1Img from '../assets/w1.jpg'
import w2Img from '../assets/w2.jpg'
import m1Img from '../assets/m1.jpg'
import m2Img from '../assets/m2.jpg'

const projects = [
  {
    id: 1,
    name: "Personal Portfolio",
    category: "UI Platform",
    image: astraImg,
    accent: "cyan",
    accentHex: "#22d3ee",
    accentRgb: "34, 211, 238",
    sysId: "PRJ-01 // NITIN",
    metadata: ["UI Project", "Full Stack", "Next-Gen UI"],
    tech: ["HTML5", "CSS3", "JavaScript", "Bootstrap"],
    features: [
  "Interactive project showcase with live demo integration",
  "Adaptive interface with glassmorphism effects",
  "Smooth scroll-driven animations and micro-interactions",
  "High-performance responsive frontend architecture"
],
    liveUrl: "https://nitin24portfolio.netlify.app/", 
    githubUrl: "https://github.com/Nitin119-web/Portfolio-html-css-"
  },
  {
    id: 2,
    name: "Customer Relationship Management",
    category: "AI-Powered Web Application",
    image: w1Img,
    accent: "emerald",
    accentHex: "#10b981",
    accentRgb: "16, 185, 129",
    sysId: "PRJ-02 // CRM",
    metadata: ["AI Integration", "Full Stack", "CRM"],
    tech: ["React.js", "Node.js", "MongoDB", "OpenAI API"],
    features: [
  "AI-driven customer behavior analysis and insights",
  "Automated lead management and customer tracking",
  "Real-time analytics dashboard with smart reporting",
  "Intelligent customer interaction and engagement system"
],
    liveUrl: "https://customer-relationship-mana.netlify.app/",
    githubUrl: "https://github.com/Nitin119-web/Customer-Churn-Prediction-System"
  },
  {
    id: 3,
    name: "Rock Paper Scissors Pro",
    category: "Frontend Development",
    image: w2Img,
    accent: "violet",
    accentHex: "#a78bfa",
    accentRgb: "167, 139, 250",
    sysId: "PRJ-03 // ROCK",
    metadata: ["JavaScript", "Game Logic", "Interactive UI"],
    tech: ["HTML5", "CSS3", "JavaScript"],
    features: [
      "Interactive player-versus-computer gameplay experience",
  "Real-time score management and result visualization",
  "Dynamic game logic powered by JavaScript algorithms",
  "Responsive design optimized for desktop and mobile devices"
    ],
    liveUrl: "https://rock-paper-scissor-nitin.netlify.app/",
    githubUrl: "https://github.com/Nitin119-web/Rock-Paper-Scissor-Game"
  },
  {
    id: 4,
    name: "Age Calculator",
    category: "Utility Application",
    image: m1Img,
    accent: "amber",
    accentHex: "#fbbf24",
    accentRgb: "251, 191, 36",
    sysId: "PRJ-04 // AGE",
    metadata: ["JavaScript", "Date Calculations", "Utility Tool"],
    tech: ["HTML5", "CSS3", "JavaScript"],
    features: [
  "Accurate age calculation based on date of birth",
  "Real-time age breakdown in years, months, and days",
  "User-friendly interface with instant result generation",
  "Responsive design for seamless cross-device usage"
],
    liveUrl: "https://age-calculator-nitin.netlify.app/",
    githubUrl: "https://github.com/Nitin119-web/Age-Calculator"
  },
  {
    id: 5,
    name: "The Math Academy",
    category: "Educational Platform",
    image: m2Img,
    accent: "rose",
    accentHex: "#f43f5e",
    accentRgb: "244, 63, 94",
    sysId: "PRJ-05 // MATH",
    metadata: ["Education", "Learning Portal", "Student Resources"],
    tech: ["HTML5", "CSS3", "JavaScript"],
    features: [
  "Comprehensive course information and learning resources",
  "Interactive student enrollment and inquiry system",
  "Structured subject-wise content organization",
  "Responsive design optimized for students and parents"
],
    liveUrl: "https://math-tution.netlify.app/",
    githubUrl: "https://github.com/Nitin119-web/Front-end-"
  }
]

const Projects = () => {
  const [activeIndex, setActiveIndex] = useState(0)
  const [isMobile, setIsMobile] = useState(false)
  const [dragStartX, setDragStartX] = useState(0)
  const [isDragging, setIsDragging] = useState(false)
  const [dragOffset, setDragOffset] = useState(0)
  const activeProject = projects[activeIndex]

  // Handle responsive check
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 1024)
    }
    handleResize()
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  const nextProject = () => {
    setActiveIndex((prev) => (prev + 1) % projects.length)
  }

  const prevProject = () => {
    setActiveIndex((prev) => (prev - 1 + projects.length) % projects.length)
  }

  // Swipe gesture handling
  const handleTouchStart = (e) => {
    setDragStartX(e.touches[0].clientX)
    setIsDragging(true)
    setDragOffset(0)
  }

  const handleTouchMove = (e) => {
    if (!isDragging) return
    const diff = e.touches[0].clientX - dragStartX
    setDragOffset(diff)
  }

  const handleTouchEnd = () => {
    if (!isDragging) return
    setIsDragging(false)
    
    const xSpacing = isMobile ? 85 : 185
    const dragProgress = dragOffset / xSpacing
    
    if (dragProgress < -0.3) {
      nextProject()
    } else if (dragProgress > 0.3) {
      prevProject()
    }
    setDragOffset(0)
  }

  const handleMouseDown = (e) => {
    setDragStartX(e.clientX)
    setIsDragging(true)
    setDragOffset(0)
  }

  const handleMouseMove = (e) => {
    if (!isDragging) return
    const diff = e.clientX - dragStartX
    setDragOffset(diff)
  }

  const handleMouseUpOrLeave = () => {
    if (!isDragging) return
    setIsDragging(false)
    
    const xSpacing = isMobile ? 85 : 185
    const dragProgress = dragOffset / xSpacing
    
    if (dragProgress < -0.3) {
      nextProject()
    } else if (dragProgress > 0.3) {
      prevProject()
    }
    setDragOffset(0)
  }

  // Shortest path circular difference calculation
  const getShortestDiff = (idx) => {
    let diff = idx - activeIndex
    const len = projects.length
    if (diff > len / 2) diff -= len
    if (diff < -len / 2) diff += len
    return diff
  }

  return (
    <section id="projects" className="w-full min-h-screen relative py-24 flex flex-col items-center justify-center bg-transparent overflow-hidden">
      
      {/* Background Dynamic Color Glow */}
      <div 
        className="absolute w-[400px] h-[400px] rounded-full blur-[120px] pointer-events-none opacity-25 z-0 transition-all duration-1000"
        style={{
          background: `radial-gradient(circle, ${activeProject.accentHex} 0%, transparent 70%)`,
          top: '30%',
          left: isMobile ? '10%' : '25%'
        }}
      />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="flex items-center gap-3 justify-center lg:justify-start mb-6">
          <span 
            className="w-2.5 h-2.5 rounded-full animate-pulse transition-all duration-700" 
            style={{ 
              backgroundColor: activeProject.accentHex,
              boxShadow: `0 0 10px ${activeProject.accentHex}`
            }}
          />
          <span 
            className="text-sm sm:text-base font-mono tracking-widest uppercase font-bold transition-colors duration-700"
            style={{ color: activeProject.accentHex }}
          >
            // 04. PROJECTS
          </span>
        </div>
        
        <h2 className="text-3xl sm:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white via-neutral-100 to-neutral-400 tracking-tight leading-tight mb-16 text-center lg:text-left">
          Featured Work
        </h2>

        {/* Console Container Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center w-full">
          
          {/* Left/Top Column: Circular 3D Project Gallery */}
          <div className="lg:col-span-7 flex flex-col items-center justify-center w-full relative">
            
            {/* 3D Viewport wrapper */}
            <div 
              className="relative w-full flex items-center justify-center select-none"
              style={{ 
                height: isMobile ? '320px' : '480px',
                perspective: '1200px',
                perspectiveOrigin: 'center center'
              }}
              onTouchStart={handleTouchStart}
              onTouchMove={handleTouchMove}
              onTouchEnd={handleTouchEnd}
              onMouseDown={handleMouseDown}
              onMouseMove={handleMouseMove}
              onMouseUp={handleMouseUpOrLeave}
              onMouseLeave={handleMouseUpOrLeave}
            >
              {/* Rotating Track */}
              <div 
                className="relative w-full h-full flex items-center justify-center"
                style={{ transformStyle: 'preserve-3d' }}
              >
                {projects.map((project, idx) => {
                  const xSpacing = isMobile ? 85 : 185
                  const zSpacing = isMobile ? 70 : 160
                  const yRot = isMobile ? 25 : 35
                  
                  const dragProgress = dragOffset / xSpacing
                  const clampedProgress = Math.max(-1.2, Math.min(1.2, dragProgress))
                  const diff = getShortestDiff(idx) + clampedProgress
                  
                  const isActive = idx === activeIndex
                  
                  const translateX = diff * xSpacing
                  const translateZ = -Math.abs(diff) * zSpacing
                  const rotateY = -diff * yRot
                  const scale = 1 - Math.min(1, Math.abs(diff)) * (isMobile ? 0.15 : 0.12)
                  const opacity = Math.abs(diff) > 2 ? 0 : (1 - Math.abs(diff) * 0.45)
                  const zIndex = 10 - Math.round(Math.abs(diff))

                  return (
                    <motion.div
                      key={project.id}
                      onClick={() => setActiveIndex(idx)}
                      animate={{
                        x: translateX,
                        z: translateZ,
                        rotateY: rotateY,
                        scale: scale,
                        opacity: opacity,
                        zIndex: zIndex
                      }}
                      transition={{
                        type: 'spring',
                        stiffness: 300,
                        damping: 28
                      }}
                      style={{
                        transformStyle: 'preserve-3d',
                        width: isMobile ? '200px' : '280px',
                        height: isMobile ? '260px' : '380px'
                      }}
                      className={`absolute rounded-2xl cursor-pointer select-none bg-[#070707] transition-all duration-500 overflow-hidden group flex flex-col border border-white/10`}
                    >
                      {/* Active Status Highlight Border */}
                      <div 
                        className="absolute inset-0 border-[2px] rounded-2xl pointer-events-none transition-all duration-700 z-30"
                        style={{ 
                          borderColor: isActive ? project.accentHex : 'transparent',
                          boxShadow: isActive ? `inset 0 0 20px rgba(${project.accentRgb}, 0.15), 0 0 25px rgba(${project.accentRgb}, 0.25)` : 'none'
                        }}
                      />

                      {/* Dynamic Neon Corner Brackets */}
                      <div className="absolute top-1.5 left-1.5 w-3 h-3 border-t-[2px] border-l-[2px] z-30 transition-all duration-300 transform group-hover:-translate-x-1 group-hover:-translate-y-1" style={{ borderColor: isActive ? project.accentHex : 'rgba(255,255,255,0.2)' }} />
                      <div className="absolute top-1.5 right-1.5 w-3 h-3 border-t-[2px] border-r-[2px] z-30 transition-all duration-300 transform group-hover:translate-x-1 group-hover:-translate-y-1" style={{ borderColor: isActive ? project.accentHex : 'rgba(255,255,255,0.2)' }} />
                      <div className="absolute bottom-1.5 left-1.5 w-3 h-3 border-b-[2px] border-l-[2px] z-30 transition-all duration-300 transform group-hover:-translate-x-1 group-hover:translate-y-1" style={{ borderColor: isActive ? project.accentHex : 'rgba(255,255,255,0.2)' }} />
                      <div className="absolute bottom-1.5 right-1.5 w-3 h-3 border-b-[2px] border-r-[2px] z-30 transition-all duration-300 transform group-hover:translate-x-1 group-hover:translate-y-1" style={{ borderColor: isActive ? project.accentHex : 'rgba(255,255,255,0.2)' }} />

                      {/* Top-Right Active Status Indicator */}
                      <div 
                        className="absolute top-3 right-4 px-2 py-0.5 z-20 select-none hidden sm:block bg-[#070707] border"
                        style={{ borderColor: isActive ? `rgba(${project.accentRgb},0.4)` : 'rgba(255,255,255,0.1)' }}
                      >
                        <span 
                          className="text-[8px] font-mono tracking-widest font-black uppercase transition-colors duration-700"
                          style={{ color: isActive ? project.accentHex : '#737373' }}
                        >
                          {isActive ? '◉ SELECTED' : '◉ BACKUP'}
                        </span>
                      </div>

                      {/* Project Screenshot / Visual Backdrop */}
                      <div className="relative w-full h-[65%] overflow-hidden bg-neutral-900">
                        <img 
                          src={project.image} 
                          alt={project.name}
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                        {/* Shading Mask */}
                        <div className="absolute inset-0 bg-gradient-to-t from-[#070707] via-transparent to-transparent opacity-90" />
                      </div>

                      {/* Card Info footer */}
                      <div className="px-4 py-3 flex-1 flex flex-col justify-between select-none relative z-10 bg-[#070707]">
                        <div>
                          <p className="text-[8px] font-mono tracking-[0.2em] font-bold text-gray-500 uppercase">
                            {project.sysId}
                          </p>
                          <h3 className="text-sm sm:text-base font-black tracking-tight text-white uppercase mt-0.5 leading-tight group-hover:text-neutral-100 transition-colors duration-300">
                            {project.name}
                          </h3>
                        </div>
                        
                        <div className="flex items-center justify-between mt-2 pt-2 border-t border-white/5">
                          <span className="text-[9px] font-mono font-bold tracking-wider text-gray-400">
                            {project.category}
                          </span>
                          <span 
                            className="text-[9px] font-black tracking-widest"
                            style={{ color: isActive ? project.accentHex : 'rgba(255,255,255,0.2)' }}
                          >
                            MODULE // 0{project.id}
                          </span>
                        </div>
                      </div>
                    </motion.div>
                  )
                })}
              </div>
            </div>

            {/* Slider Navigation Arrows */}
            <div className="flex items-center gap-6 mt-4 relative z-20">
              <button 
                onClick={prevProject}
                className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-white/5 active:scale-95 transition-all text-gray-400 hover:text-white"
                aria-label="Previous Project"
              >
                <FaChevronLeft className="text-xs" />
              </button>
              <span className="text-[10px] font-mono text-gray-500 tracking-wider">
                DRAG OR CLICK TO ROTATE // {activeIndex + 1} OF {projects.length}
              </span>
              <button 
                onClick={nextProject}
                className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-white/5 active:scale-95 transition-all text-gray-400 hover:text-white"
                aria-label="Next Project"
              >
                <FaChevronRight className="text-xs" />
              </button>
            </div>
          </div>

          {/* Right/Bottom Column: Dynamic Project Information Panel */}
          <div className="lg:col-span-5 w-full">
            <div 
              className="w-full rounded-2xl bg-[#070707] transition-all duration-700 border p-6 flex flex-col gap-6 relative overflow-hidden"
              style={{
                borderColor: `rgba(${activeProject.accentRgb}, 0.25)`,
                boxShadow: `0 20px 40px rgba(0, 0, 0, 0.6), 0 0 30px rgba(${activeProject.accentRgb}, 0.05)`
              }}
            >
              {/* Corner Sci-Fi Designator Lines */}
              <div className="absolute top-0 right-0 w-24 h-1 border-t transition-colors duration-700" style={{ borderTopColor: activeProject.accentHex }} />
              <div className="absolute top-0 right-0 w-1 h-24 border-r transition-colors duration-700" style={{ borderRightColor: activeProject.accentHex }} />

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeIndex}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.35, ease: 'easeOut' }}
                  className="flex flex-col gap-5"
                >
                  {/* Category & Status Indicator */}
                  <div className="flex items-center justify-between border-b border-white/5 pb-3">
                    <span 
                      className="text-xs font-mono font-bold tracking-[0.25em] uppercase transition-colors duration-700"
                      style={{ color: activeProject.accentHex }}
                    >
                      {activeProject.category}
                    </span>
                    <span className="text-[9px] font-mono text-gray-500 font-semibold tracking-widest uppercase">
                      SYSTEM READOUT ACTIVE
                    </span>
                  </div>

                  {/* Title & System Designation */}
                  <div>
                    <span className="text-[9px] font-bold tracking-[0.22em] text-neutral-600 block uppercase">
                      {activeProject.sysId}
                    </span>
                    <h3 className="text-2xl sm:text-3xl font-black text-white uppercase tracking-tight leading-none mt-1">
                      {activeProject.name}
                    </h3>
                  </div>

                  {/* Project Metadata Area - Badges & tags (concise only, no paragraphs) */}
                  <div className="flex flex-wrap gap-2">
                    {activeProject.metadata.map((meta, mIdx) => (
                      <span
                        key={mIdx}
                        className="text-[9px] font-bold tracking-widest uppercase px-2.5 py-1 rounded bg-neutral-900 border border-white/5 text-gray-300"
                      >
                        {meta}
                      </span>
                    ))}
                  </div>

                  {/* Tech Stack Tags */}
                  <div>
                    <span className="text-[9px] font-bold font-mono tracking-widest text-neutral-500 uppercase block mb-2">
                      // TECH STACK
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {activeProject.tech.map((techItem, tIdx) => (
                        <span
                          key={tIdx}
                          className="text-[9px] sm:text-[10px] font-mono font-bold tracking-wide uppercase px-2.5 py-1 rounded bg-[#0b0b0b] transition-all duration-300 hover:scale-105 border hover:border-white/20 select-none text-neutral-300"
                          style={{
                            borderColor: `rgba(${activeProject.accentRgb}, 0.1)`
                          }}
                        >
                          {techItem}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Key Features (Short bullet points with macOS styled solid dots) */}
                  <div>
                    <span className="text-[9px] font-bold font-mono tracking-widest text-neutral-500 uppercase block mb-2">
                      // SYSTEM CAPABILITIES
                    </span>
                    <ul className="space-y-2">
                      {activeProject.features.map((feature, fIdx) => {
                        const bulletColors = ['#FF5F57', '#FFBD2E', '#007AFF', '#28C840']
                        const bulletColor = bulletColors[fIdx % bulletColors.length]
                        return (
                          <li
                            key={fIdx}
                            className="flex items-start gap-2.5 text-xs text-neutral-300 font-semibold tracking-wide uppercase leading-normal"
                          >
                            <span
                              className="w-[7px] h-[7px] rounded-full mt-1 flex-shrink-0"
                              style={{ backgroundColor: bulletColor }}
                            />
                            <span>{feature}</span>
                          </li>
                        )
                      })}
                    </ul>
                  </div>

                  {/* Action Link Buttons */}
                  <div className="flex items-center gap-3 pt-3 border-t border-white/5 mt-1 select-none">
                    <a
                      href={activeProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded font-mono font-bold text-xs uppercase transition-all duration-300 border text-black hover:text-white"
                      style={{
                        backgroundColor: activeProject.accentHex,
                        borderColor: activeProject.accentHex,
                        boxShadow: `0 4px 15px rgba(${activeProject.accentRgb}, 0.2)`
                      }}
                    >
                      <FaExternalLinkAlt className="text-2xs" />
                      Live Demo
                    </a>
                    <a
                      href={activeProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded font-mono font-bold text-xs uppercase transition-all duration-300 border bg-transparent text-gray-300 hover:text-white"
                      style={{
                        borderColor: `rgba(${activeProject.accentRgb}, 0.35)`,
                        hoverBorderColor: activeProject.accentHex
                      }}
                    >
                      <FaGithub className="text-xs" />
                      Repository
                    </a>
                  </div>

                </motion.div>
              </AnimatePresence>

            </div>
          </div>

        </div>

      </div>
    </section>
  )
}

export default Projects