import React from 'react'
import { motion } from 'framer-motion'
import LogoLoop from '../components/LogoLoop'
import { 
  FaLaptopCode, 
  FaServer, 
  FaDatabase, 
  FaTools,
  FaPython,
  FaGithub,
  FaReact,
  FaNodeJs,
  FaGitAlt
} from 'react-icons/fa'
import { 
  SiJavascript, 
  SiTailwindcss, 
  SiBootstrap, 
  SiExpress, 
  SiMongodb, 
  SiMysql, 
  SiCplusplus, 
  SiCanva 
} from 'react-icons/si'

// Brutalist-inspired 3D Tilt Card — reference design adapted to dark emerald/cyan theme
const TiltCard = ({ card, idx }) => {
  const cardRef = React.useRef(null)
  const [tiltStyle, setTiltStyle] = React.useState({})
  const [glowStyle, setGlowStyle] = React.useState({ opacity: 0 })

  const handleMouseMove = (e) => {
    const el = cardRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    const rX = -((y - rect.height / 2) / (rect.height / 2)) * 12
    const rY = ((x - rect.width / 2) / (rect.width / 2)) * 12
    setTiltStyle({
      transform: `perspective(1000px) rotateX(${rX}deg) rotateY(${rY}deg) scale3d(1.02, 1.02, 1.02)`,
      transition: 'transform 0.1s ease-out'
    })
    setGlowStyle({
      opacity: 1,
      background: `radial-gradient(circle 200px at ${x}px ${y}px, ${card.accentColor === 'emerald' ? 'rgba(16,185,129,0.18)' : 'rgba(6,182,212,0.18)'}, transparent)`
    })
  }

  const handleMouseLeave = () => {
    setTiltStyle({
      transform: 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1,1,1)',
      transition: 'transform 0.5s cubic-bezier(0.16,1,0.3,1)'
    })
    setGlowStyle({ opacity: 0, transition: 'opacity 0.5s ease' })
  }

  const isEm = card.accentColor === 'emerald'
  const bright = isEm ? '#34d399' : '#22d3ee'
  const mid = isEm ? '#10b981' : '#06b6d4'
  const dimBorder = isEm ? 'rgba(16,185,129,0.4)' : 'rgba(6,182,212,0.4)'
  const stripeRgb = isEm ? '16,185,129' : '6,182,212'

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.6, delay: 0.08 * idx, ease: [0.16, 1, 0.3, 1] }}
      style={{
        ...tiltStyle,
        border: `2px solid ${dimBorder}`,
        boxShadow: `5px 5px 0 ${dimBorder}`,
        transformStyle: 'preserve-3d'
      }}
      className="relative group cursor-target select-none flex flex-col bg-[#070707] overflow-hidden will-change-transform transform-gpu text-left transition-all duration-300"
    >
      {/* Dynamic mouse spotlight */}
      <div className="absolute inset-0 pointer-events-none z-0 transition-opacity duration-300" style={glowStyle} />

      {/* ─── ACCENT HEADER BANNER ─── */}
      <div
        className="relative overflow-hidden flex-shrink-0"
        style={{ height: '86px', borderBottom: `2px solid ${dimBorder}` }}
      >
        {/* Diagonal stripe fill */}
        <div className="absolute inset-0" style={{
          background: `rgba(${stripeRgb},0.035)`,
          backgroundImage: `repeating-linear-gradient(45deg, transparent 0px, transparent 8px, rgba(${stripeRgb},0.06) 8px, rgba(${stripeRgb},0.06) 10px)`
        }} />
        {/* Ghost index number */}
        <span
          className="absolute right-2 bottom-0 font-black leading-none tracking-tighter pointer-events-none select-none"
          style={{ fontSize: '4.8rem', color: `rgba(${stripeRgb},0.07)` }}
        >
          {String(idx + 1).padStart(2, '0')}
        </span>
        {/* Icon block anchored bottom-left (like avatar in reference) */}
        <div
          className="absolute bottom-0 left-4 w-14 h-14 flex items-center justify-center text-2xl"
          style={{ background: '#070707', border: `2px solid ${dimBorder}`, borderBottom: 'none', borderLeft: 'none' }}
        >
          <span style={{ color: bright }}>{card.icon}</span>
        </div>
        {/* Status badge top-right */}
        <div
          className="absolute top-3 right-3 px-2 py-0.5"
          style={{ background: '#070707', border: `2px solid ${dimBorder}` }}
        >
          <span
            className="text-[9px] font-black tracking-[0.18em] uppercase"
            style={{ color: bright }}
          >
            ◉ ACTIVE
          </span>
        </div>
      </div>

      {/* ─── BODY ─── */}
      <div className="px-4 pt-3 pb-3 relative z-10 flex flex-col gap-1.5 flex-1">
        {/* System ID handle */}
        <p className="text-[9px] font-bold tracking-[0.22em] uppercase" style={{ color: 'rgba(255,255,255,0.2)' }}>
          {card.sysId}
        </p>
        {/* Card title */}
        <h4
          className="font-black uppercase leading-tight transition-colors duration-300 group-hover:text-white"
          style={{ fontSize: '1.05rem', letterSpacing: '-0.01em', color: '#e0e0e0' }}
        >
          {card.title}
        </h4>
        {/* Skill list with macOS-style solid bullets */}
        <ul className="space-y-1.5 mt-1">
          {card.skills.map((skill, sIdx) => {
            const dotColors = ['#FF5F57', '#FFBD2E', '#007AFF', '#28C840']
            const dotColor = dotColors[sIdx % dotColors.length]
            return (
              <li
                key={sIdx}
                className="flex items-center gap-2 text-[10.5px] font-semibold tracking-wide uppercase"
                style={{ color: 'rgba(220,220,220,0.88)' }}
              >
                <span
                  className="flex-shrink-0 w-[7px] h-[7px] rounded-full"
                  style={{ background: dotColor }}
                />
                {skill}
              </li>
            )
          })}
        </ul>
      </div>

      {/* ─── FOOTER STRIP ─── */}
      <div
        className="flex items-center justify-between px-4 py-2.5 relative z-10 transition-colors duration-300 group-hover:bg-[#0c0c0c]"
        style={{ borderTop: `2px solid ${dimBorder}`, background: '#070707' }}
      >
        <span className="text-[9px] font-black tracking-[0.2em] uppercase" style={{ color: mid }}>
          MODULE LOADED
        </span>
        <span className="text-[9px] font-mono tracking-wider" style={{ color: 'rgba(255,255,255,0.18)' }}>
          v2.0.25
        </span>
      </div>
    </motion.div>
  )
}

const Skills = () => {
  const cpuRef = React.useRef(null)
  const [cpuTilt, setCpuTilt] = React.useState({})
  const [cpuGlow, setCpuGlow] = React.useState({ opacity: 0 })

  const handleCpuMouseMove = (e) => {
    const cardEl = cpuRef.current
    if (!cardEl) return
    const rect = cardEl.getBoundingClientRect()
    const width = rect.width
    const height = rect.height
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    const mouseX = e.clientX - rect.left - width / 2
    const mouseY = e.clientY - rect.top - height / 2
    const rX = -(mouseY / (height / 2)) * 5 // max 5 degrees tilt
    const rY = (mouseX / (width / 2)) * 5

    setCpuTilt({
      transform: `perspective(1000px) rotateX(${rX}deg) rotateY(${rY}deg) scale3d(1.01, 1.01, 1.01)`,
      transition: 'transform 0.1s ease-out'
    })

    setCpuGlow({
      opacity: 1,
      background: `radial-gradient(circle 180px at ${x}px ${y}px, rgba(34, 211, 238, 0.12), transparent)`
    })
  }

  const handleCpuMouseLeave = () => {
    setCpuTilt({
      transform: 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)',
      transition: 'transform 0.5s cubic-bezier(0.16, 1, 0.3, 1)'
    })
    setCpuGlow({
      opacity: 0,
      transition: 'opacity 0.5s ease'
    })
  }

  const expertiseCards = [
    {
      title: "Frontend Development",
      sysId: "FE-DEV // SYS-01",
      icon: <FaLaptopCode />,
      accentColor: "emerald",
      glowColor: "rgba(16, 185, 129, 0.3)",
      shadow: "0 20px 40px rgba(0, 0, 0, 0.5), 0 0 25px rgba(16, 185, 129, 0.12)",
      skills: [
        "React.js",
        "JavaScript",
        "Tailwind CSS",
        "Bootstrap"
      ]
    },
    {
      title: "Backend Development",
      sysId: "BE-DEV // SYS-02",
      icon: <FaServer />,
      accentColor: "cyan",
      glowColor: "rgba(6, 182, 212, 0.3)",
      shadow: "0 20px 40px rgba(0, 0, 0, 0.5), 0 0 25px rgba(6, 182, 212, 0.12)",
      skills: [
        "Node.js",
        "Express.js",
        "REST APIs",
        "JWT Auth"
      ]
    },
    {
      title: "Database Management",
      sysId: "DB-MGR // SYS-03",
      icon: <FaDatabase />,
      accentColor: "emerald",
      glowColor: "rgba(16, 185, 129, 0.3)",
      shadow: "0 20px 40px rgba(0, 0, 0, 0.5), 0 0 25px rgba(16, 185, 129, 0.12)",
      skills: [
        "MongoDB",
        "MySQL",
        "Data Modeling",
        "Query Optimization"
      ]
    },
    {
      title: "Development Tools",
      sysId: "DEV-TL // SYS-04",
      icon: <FaTools />,
      accentColor: "cyan",
      glowColor: "rgba(6, 182, 212, 0.3)",
      shadow: "0 20px 40px rgba(0, 0, 0, 0.5), 0 0 25px rgba(6, 182, 212, 0.12)",
      skills: [
        "Git & GitHub",
        "C++ / Python",
        "VS Code / Postman",
        "Canva"
      ]
    }
  ]

  const techLogos = [
    { node: <span style={{ color: '#ffffff' }}><FaReact /></span>,      title: 'React.js' },
    { node: <span style={{ color: '#ffffff' }}><SiJavascript /></span>,  title: 'JavaScript' },
    { node: <span style={{ color: '#ffffff' }}><SiTailwindcss /></span>, title: 'Tailwind CSS' },
    { node: <span style={{ color: '#ffffff' }}><SiBootstrap /></span>,   title: 'Bootstrap' },
    { node: <span style={{ color: '#ffffff' }}><FaNodeJs /></span>,      title: 'Node.js' },
    { node: <span style={{ color: '#ffffff' }}><SiExpress /></span>,     title: 'Express.js' },
    { node: <span style={{ color: '#ffffff' }}><SiMongodb /></span>,     title: 'MongoDB' },
    { node: <span style={{ color: '#ffffff' }}><SiMysql /></span>,       title: 'MySQL' },
    { node: <span style={{ color: '#ffffff' }}><FaGitAlt /></span>,      title: 'Git' },
    { node: <span style={{ color: '#ffffff' }}><FaGithub /></span>,      title: 'GitHub' },
    { node: <span style={{ color: '#ffffff' }}><SiCplusplus /></span>,   title: 'C++' },
    { node: <span style={{ color: '#ffffff' }}><FaPython /></span>,      title: 'Python' },
    { node: <span style={{ color: '#ffffff' }}><SiCanva /></span>,       title: 'Canva' },
  ]

  return (
    <section id='skills' className='w-full min-h-screen relative py-24 flex flex-col items-center justify-center bg-transparent overflow-hidden'>
      <div className='relative z-10 w-full max-w-7xl mx-auto px-6'>
        
        {/* Section Header */}
        <div className='flex items-center gap-3 justify-center lg:justify-start mb-6'>
          <span className='w-2.5 h-2.5 rounded-full bg-cyan-400 animate-pulse shadow-[0_0_10px_#22d3ee]' />
          <span className='text-sm sm:text-base font-mono tracking-widest text-cyan-400 uppercase font-bold'>
            // 02. SKILLS
          </span>
        </div>
        <h2 className='text-3xl sm:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white via-neutral-100 to-neutral-400 tracking-tight leading-tight mb-4 text-center lg:text-left'>
          Technologies I Work With
        </h2>
        <p className='text-xs sm:text-sm text-gray-400 max-w-2xl text-center lg:text-left mb-16 leading-relaxed mx-auto lg:mx-0'>
          Building responsive frontend interfaces, writing secure backend architectures, modeling high-performance databases, and automating deployments using modern development tools.
        </p>

        {/* Main 2-Column Content Layout */}
        <div className='grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center mb-24'>
          
          {/* Left Column: Title, Philosophy, Holographic CPU Core with Core Strengths */}
          <div className='lg:col-span-5 flex flex-col justify-start text-left items-start w-full'>
            <h3 className='text-4xl sm:text-5xl font-black tracking-tight leading-tight text-white mb-6 uppercase'>
              What I<br />
              <span className='text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-emerald-400'>Can Do</span>
            </h3>
            <p className='text-sm sm:text-base text-gray-300 leading-relaxed mb-8 max-w-lg'>
              My development philosophy centers around combining clean, modular component architectures with pixel-perfect designs. I build digital products focused heavily on performance, accessibility, search engine optimization, and smooth interactive animations.
            </p>

            {/* Holographic CPU Core Visualizer (Glassmorphic with 3D Tilt) */}
            <motion.div
              ref={cpuRef}
              onMouseMove={handleCpuMouseMove}
              onMouseLeave={handleCpuMouseLeave}
              style={cpuTilt}
              className="relative w-full max-w-[540px] h-[368px] rounded-2xl p-[1px] bg-gradient-to-br from-white/10 via-white/5 to-white/10 hover:from-cyan-500/40 hover:to-emerald-500/40 transition-all duration-500 shadow-[0_20px_50px_rgba(0,0,0,0.9)] group mx-auto lg:mx-0 will-change-transform transform-gpu cursor-target z-20"
            >
              <div className="relative w-full h-full rounded-[15px] bg-neutral-950/65 backdrop-blur-xl p-6 flex flex-col items-center justify-center select-none overflow-hidden z-20">
                {/* Dynamic spotlight glow background */}
                <div className="absolute inset-0 transition-opacity duration-300 pointer-events-none z-10" style={cpuGlow} />
                
                {/* Cyber Grid Background */}
                <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.012)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.012)_1px,transparent_1px)] bg-[size:16px_16px] pointer-events-none opacity-40 group-hover:opacity-100 transition-opacity duration-500 z-10" />

              {/* SVG Circuit Lines */}
              <svg className="absolute inset-0 w-full h-full pointer-events-none z-0" viewBox="0 0 400 400" fill="none" preserveAspectRatio="xMidYMid meet">
                {/* 6 Circuit paths — start at dot position, end at chip center */}

                {/* Top-Left: PROBLEM SOLVING dot at (110,100) → chip */}
                <path d="M 110 100 L 150 140 L 150 200" stroke="url(#cyan-gradient)" strokeWidth="1.5" strokeLinecap="round" opacity="0.4" />
                <path d="M 110 100 L 150 140 L 150 200" stroke="url(#cyan-active-gradient)" strokeWidth="2" strokeLinecap="round" strokeDasharray="10 40" strokeDashoffset="0" className="animate-circuit" />

                {/* Mid-Left: FULL STACK dot at (130,200) → chip */}
                <path d="M 130 200 L 140 200" stroke="url(#cyan-gradient)" strokeWidth="1.5" strokeLinecap="round" opacity="0.4" />
                <path d="M 130 200 L 140 200" stroke="url(#cyan-active-gradient)" strokeWidth="2" strokeLinecap="round" strokeDasharray="8 30" strokeDashoffset="0" className="animate-circuit" />

                {/* Bottom-Left: CLEAN CODE dot at (110,300) → chip */}
                <path d="M 110 300 L 150 260 L 150 200" stroke="url(#emerald-gradient)" strokeWidth="1.5" strokeLinecap="round" opacity="0.4" />
                <path d="M 110 300 L 150 260 L 150 200" stroke="url(#emerald-active-gradient)" strokeWidth="2" strokeLinecap="round" strokeDasharray="15 35" strokeDashoffset="0" className="animate-circuit" />

                {/* Top-Right: RESPONSIVE DESIGN dot at (290,100) → chip */}
                <path d="M 290 100 L 250 140 L 250 200" stroke="url(#emerald-gradient)" strokeWidth="1.5" strokeLinecap="round" opacity="0.4" />
                <path d="M 290 100 L 250 140 L 250 200" stroke="url(#emerald-active-gradient)" strokeWidth="2" strokeLinecap="round" strokeDasharray="10 45" strokeDashoffset="0" className="animate-circuit-reverse" />

                {/* Mid-Right: API DEVELOPMENT dot at (270,200) → chip */}
                <path d="M 270 200 L 260 200" stroke="url(#emerald-gradient)" strokeWidth="1.5" strokeLinecap="round" opacity="0.4" />
                <path d="M 270 200 L 260 200" stroke="url(#emerald-active-gradient)" strokeWidth="2" strokeLinecap="round" strokeDasharray="8 35" strokeDashoffset="0" className="animate-circuit-reverse" />

                {/* Bottom-Right: CONTINUOUS LEARNING dot at (290,300) → chip */}
                <path d="M 290 300 L 250 260 L 250 200" stroke="url(#cyan-gradient)" strokeWidth="1.5" strokeLinecap="round" opacity="0.4" />
                <path d="M 290 300 L 250 260 L 250 200" stroke="url(#cyan-active-gradient)" strokeWidth="2" strokeLinecap="round" strokeDasharray="12 40" strokeDashoffset="0" className="animate-circuit-reverse" />

                {/* SVG definitions */}
                <defs>
                  <linearGradient id="cyan-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#06b6d4" stopOpacity="0.8" />
                    <stop offset="100%" stopColor="#0d9488" stopOpacity="0.2" />
                  </linearGradient>
                  <linearGradient id="cyan-active-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#22d3ee" />
                    <stop offset="100%" stopColor="#06b6d4" />
                  </linearGradient>
                  <linearGradient id="emerald-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#10b981" stopOpacity="0.8" />
                    <stop offset="100%" stopColor="#0f766e" stopOpacity="0.2" />
                  </linearGradient>
                  <linearGradient id="emerald-active-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#34d399" />
                    <stop offset="100%" stopColor="#10b981" />
                  </linearGradient>
                </defs>
              </svg>

              {/* Rotating glowing rings */}
              <div className="absolute w-[240px] h-[240px] rounded-full border border-white/5 flex items-center justify-center z-10">
                <div className="absolute inset-0 rounded-full border border-cyan-500/10 animate-[spin_40s_linear_infinite]" />
                <div className="absolute w-[200px] h-[200px] rounded-full border border-dashed border-emerald-500/10 animate-[spin_20s_linear_infinite_reverse]" />
                
                {/* Central Microchip Core Design (Proportioned & detailed as a physical chip) */}
                <div className="w-[110px] h-[110px] rounded-xl bg-gradient-to-br from-neutral-900 via-neutral-950 to-neutral-900 border border-neutral-800 shadow-[inset_0_2px_4px_rgba(255,255,255,0.05),0_15px_35px_rgba(0,0,0,0.9)] flex flex-col items-center justify-center p-3 z-20 group-hover:border-cyan-500/30 transition-all duration-500 relative">
                  
                  {/* Pin 1 Indicator (Top-Left dot) */}
                  <div className="absolute top-2 left-2 w-1.5 h-1.5 rounded-full bg-yellow-500/60 shadow-[0_0_4px_#eab308]" />

                  {/* Chip Pins (Left Side) */}
                  <div className="absolute -left-2 top-0 bottom-0 flex flex-col justify-around py-3">
                    <div className="w-2.5 h-1 bg-gradient-to-r from-gray-500 to-gray-700 rounded-l shadow-sm" />
                    <div className="w-2.5 h-1 bg-gradient-to-r from-gray-500 to-gray-700 rounded-l shadow-sm" />
                    <div className="w-2.5 h-1 bg-gradient-to-r from-gray-500 to-gray-700 rounded-l shadow-sm" />
                    <div className="w-2.5 h-1 bg-gradient-to-r from-gray-500 to-gray-700 rounded-l shadow-sm" />
                  </div>

                  {/* Chip Pins (Right Side) */}
                  <div className="absolute -right-2 top-0 bottom-0 flex flex-col justify-around py-3">
                    <div className="w-2.5 h-1 bg-gradient-to-l from-gray-500 to-gray-700 rounded-r shadow-sm" />
                    <div className="w-2.5 h-1 bg-gradient-to-l from-gray-500 to-gray-700 rounded-r shadow-sm" />
                    <div className="w-2.5 h-1 bg-gradient-to-l from-gray-500 to-gray-700 rounded-r shadow-sm" />
                    <div className="w-2.5 h-1 bg-gradient-to-l from-gray-500 to-gray-700 rounded-r shadow-sm" />
                  </div>

                  <div className="w-6 h-6 rounded-lg bg-neutral-900 border border-white/5 flex items-center justify-center mb-1.5 text-cyan-400 group-hover:scale-110 transition-transform duration-500 shadow-inner">
                    🧠
                  </div>
                  <span className="text-[9px] font-mono tracking-widest text-emerald-400 font-bold flex items-center gap-1">NITIN</span>
                  <span className="text-[7px] font-mono text-gray-500 mt-0.5 uppercase">STRENGTHS</span>
                </div>
              </div>

              {/* 6 Circuit Nodes (Proportionally positioned so text flows outwards to avoid processor overlap) */}
              
              {/* Left Column Nodes (aligned text-right, dots sit on the right end at wire start) */}
              {/* Top-Left: Problem Solving */}
              <div className="absolute top-[25%] left-0 w-[27.5%] -translate-y-1/2 flex justify-end items-center gap-3.5 z-20">
                <span className="text-[8px] sm:text-[9px] font-mono font-bold tracking-wider text-gray-400 uppercase mt-0.5 whitespace-nowrap">PROBLEM SOLVING</span>
                <div className="relative flex items-center justify-center w-2 h-2 shrink-0">
                  <div className="w-2 h-2 rounded-full bg-cyan-400 animate-ping shadow-[0_0_8px_#22d3ee] absolute" />
                  <div className="w-2 h-2 rounded-full bg-cyan-500 absolute" />
                </div>
              </div>

              {/* Mid-Left: Full Stack Development */}
              <div className="absolute top-[50%] left-0 w-[32.5%] -translate-y-1/2 flex justify-end items-center gap-3.5 z-20">
                <span className="text-[8px] sm:text-[9px] font-mono font-bold tracking-wider text-gray-400 uppercase mt-0.5 whitespace-nowrap">FULL STACK DEVELOPMENT</span>
                <div className="relative flex items-center justify-center w-2 h-2 shrink-0">
                  <div className="w-2 h-2 rounded-full bg-cyan-400 animate-ping shadow-[0_0_8px_#22d3ee] absolute" />
                  <div className="w-2 h-2 rounded-full bg-cyan-500 absolute" />
                </div>
              </div>

              {/* Bottom-Left: Clean Code Practices */}
              <div className="absolute top-[75%] left-0 w-[27.5%] -translate-y-1/2 flex justify-end items-center gap-3.5 z-20">
                <span className="text-[8px] sm:text-[9px] font-mono font-bold tracking-wider text-gray-400 uppercase mt-0.5 whitespace-nowrap">CLEAN CODE PRACTICES</span>
                <div className="relative flex items-center justify-center w-2 h-2 shrink-0">
                  <div className="w-2 h-2 rounded-full bg-emerald-400 animate-ping shadow-[0_0_8px_#34d399] absolute" />
                  <div className="w-2 h-2 rounded-full bg-emerald-500 absolute" />
                </div>
              </div>

              {/* Right Column Nodes (aligned text-left, dots sit on the left end at wire start) */}
              {/* Top-Right: Responsive Design */}
              <div className="absolute top-[25%] right-0 w-[27.5%] -translate-y-1/2 flex justify-start items-center gap-3.5 z-20">
                <div className="relative flex items-center justify-center w-2 h-2 shrink-0">
                  <div className="w-2 h-2 rounded-full bg-emerald-400 animate-ping shadow-[0_0_8px_#34d399] absolute" />
                  <div className="w-2 h-2 rounded-full bg-emerald-500 absolute" />
                </div>
                <span className="text-[8px] sm:text-[9px] font-mono font-bold tracking-wider text-gray-400 uppercase mt-0.5 whitespace-nowrap">RESPONSIVE DESIGN</span>
              </div>

              {/* Mid-Right: API Development */}
              <div className="absolute top-[50%] right-0 w-[32.5%] -translate-y-1/2 flex justify-start items-center gap-3.5 z-20">
                <div className="relative flex items-center justify-center w-2 h-2 shrink-0">
                  <div className="w-2 h-2 rounded-full bg-emerald-400 animate-ping shadow-[0_0_8px_#34d399] absolute" />
                  <div className="w-2 h-2 rounded-full bg-emerald-500 absolute" />
                </div>
                <span className="text-[8px] sm:text-[9px] font-mono font-bold tracking-wider text-gray-400 uppercase mt-0.5 whitespace-nowrap">API DEVELOPMENT</span>
              </div>

              {/* Bottom-Right: Continuous Learning */}
              <div className="absolute top-[75%] right-0 w-[27.5%] -translate-y-1/2 flex justify-start items-center gap-3.5 z-20">
                <div className="relative flex items-center justify-center w-2 h-2 shrink-0">
                  <div className="w-2 h-2 rounded-full bg-cyan-400 animate-ping shadow-[0_0_8px_#22d3ee] absolute" />
                  <div className="w-2 h-2 rounded-full bg-cyan-500 absolute" />
                </div>
                <span className="text-[8px] sm:text-[9px] font-mono font-bold tracking-wider text-gray-400 uppercase mt-0.5 whitespace-nowrap">CONTINUOUS LEARNING</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Right Column: 2x2 Grid of Expertise Cards */}
        <div
          className='lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6 w-full'
          style={{ perspective: '1200px', perspectiveOrigin: 'center center' }}
        >
          {expertiseCards.map((card, idx) => (
            <TiltCard key={idx} card={card} idx={idx} />
          ))}
          </div>
        </div>

      </div>

      {/* Technology Showcase (LogoLoop) — full viewport width */}
      <div className='w-full pt-8 mt-0 relative z-10'>
        <div className='flex items-center gap-3 justify-center mb-10'>
          <span className='w-3 h-3 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_12px_#34d399]' />
          <span className='text-base sm:text-lg font-mono tracking-widest text-emerald-400 uppercase font-bold'>
            // TECHNOLOGIES I USE
          </span>
        </div>
        <div style={{ height: '80px', position: 'relative', overflow: 'hidden' }}>
          <LogoLoop
            logos={techLogos}
            speed={80}
            direction="left"
            logoHeight={52}
            gap={60}
            hoverSpeed={0}
            scaleOnHover
            ariaLabel="Technologies I use"
          />
        </div>
      </div>

    </section>
  )
}

export default Skills