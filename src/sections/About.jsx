import React, { useEffect, useState, useRef } from 'react'
import { motion, useInView, useScroll, useTransform } from 'framer-motion'

// Helper component for live animating counter
const Counter = ({ value, duration = 2 }) => {
  const [count, setCount] = useState(0)
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-50px" })

  useEffect(() => {
    if (!isInView) return

    const match = String(value).match(/^(\d+)(.*)$/)
    if (!match) {
      setCount(value)
      return
    }

    const target = parseInt(match[1], 10)
    let startTime = null

    const animateCount = (timestamp) => {
      if (!startTime) startTime = timestamp
      const progress = Math.min((timestamp - startTime) / (duration * 1000), 1)
      const easeProgress = progress * (2 - progress) // Easing out quadratic
      
      setCount(Math.floor(easeProgress * target))

      if (progress < 1) {
        requestAnimationFrame(animateCount)
      } else {
        setCount(target)
      }
    }

    requestAnimationFrame(animateCount)
  }, [isInView, value, duration])

  const match = String(value).match(/^(\d+)(.*)$/)
  const suffix = match ? match[2] : ''

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  )
}

const About = () => {
  const timelineRef = useRef(null)
  const { scrollYProgress: timelineProgress } = useScroll({
    target: timelineRef,
    offset: ["start center", "end center"]
  })
  const lineHeight = useTransform(timelineProgress, [0, 1], ["0%", "100%"])

  // Milestone 1 scroll-linked transforms (2022)
  const node1Opacity = useTransform(timelineProgress, [0, 0.15], [0, 1])
  const node1Scale = useTransform(timelineProgress, [0, 0.15], [0.5, 1])
  const node1BlurVal = useTransform(timelineProgress, [0, 0.15], [10, 0])
  const node1Blur = useTransform(node1BlurVal, (v) => `blur(${v}px)`)

  const card1Opacity = useTransform(timelineProgress, [0.05, 0.35], [0, 1])
  const card1Y = useTransform(timelineProgress, [0.05, 0.35], [50, 0])
  const card1BlurVal = useTransform(timelineProgress, [0.05, 0.35], [12, 0])
  const card1Blur = useTransform(card1BlurVal, (v) => `blur(${v}px)`)

  // Milestone 2 scroll-linked transforms (2024)
  const node2Opacity = useTransform(timelineProgress, [0.4, 0.55], [0, 1])
  const node2Scale = useTransform(timelineProgress, [0.4, 0.55], [0.5, 1])
  const node2BlurVal = useTransform(timelineProgress, [0.4, 0.55], [10, 0])
  const node2Blur = useTransform(node2BlurVal, (v) => `blur(${v}px)`)

  const card2Opacity = useTransform(timelineProgress, [0.45, 0.75], [0, 1])
  const card2Y = useTransform(timelineProgress, [0.45, 0.75], [50, 0])
  const card2BlurVal = useTransform(timelineProgress, [0.45, 0.75], [12, 0])
  const card2Blur = useTransform(card2BlurVal, (v) => `blur(${v}px)`)

  const coreSkills = {
    "stack": ["React.js", "Node.js", "Express", "MongoDB"],
    "focus": ["UI/UX Design", "Motion Paths", "Scalability"],
    "philosophy": "Flawless aesthetics meet clean code."
  }

  const metrics = [
    { value: "1500+", label: "Hours of Coding", color: "from-emerald-400 to-teal-400" },
    { value: "20+", label: "Projects Completed", color: "from-teal-400 to-cyan-400" },
    { value: "10+", label: "Core Technologies", color: "from-cyan-400 to-emerald-400" },
    { value: "18+", label: "Active Learning Months", color: "from-emerald-400 to-cyan-400" },
    { value: "8+", label: "Certificates Earned", color: "from-cyan-400 to-teal-400" }
  ]

  const beyondCodingItems = [
    { icon: "🏋️", title: "Fitness Enthusiast", desc: "Maintaining physical peak for mental clarity and discipline." },
    { icon: "💻", title: "Building Side Projects", desc: "Transforming real-world ideas into functional applications." },
    { icon: "📚", title: "Continuous Learner", desc: "Constantly acquiring knowledge across new frameworks." },
    { icon: "🎯", title: "Career Focused", desc: "Committed to professional growth, standard practices, and scalability." },
    { icon: "🎬", title: "Crime Thriller Fan", desc: "Enjoying complex plotlines, puzzle solving, and suspenseful narratives." },
    { icon: "🌐", title: "Exploring New Technologies", desc: "Staying ahead of tech curves and tracking latest industry innovations." }
  ]

  return (
    <section id='about' className='w-full min-h-screen relative bg-black overflow-hidden py-24 flex items-center justify-center border-b border-white/5'>
      
      {/* Custom Layered Geometric Background (inspired by user reference image) */}
      <div className='absolute inset-0 pointer-events-none overflow-hidden z-0'>
        {/* Dark background base */}
        <div className="absolute inset-0 bg-gradient-to-b from-black via-neutral-950 to-black" />

        {/* Diagonal geometric capsules group */}
        <div className="absolute right-[-15%] top-[-20%] w-[120%] h-[120%] flex items-center justify-center rotate-[-40deg] transform-gpu">
          {/* Accent Line 1 */}
          <div className="absolute right-[5%] w-[1px] h-[150vh] bg-gradient-to-b from-transparent via-white/5 to-transparent" />

          {/* Capsule 1: Large primary dark capsule */}
          <div className="absolute right-[10%] w-[25vw] h-[120vh] min-w-[280px] rounded-full bg-gradient-to-b from-neutral-900/90 to-neutral-950/95 border border-white/5 shadow-[-20px_-20px_50px_rgba(0,0,0,0.95),20px_20px_50px_rgba(0,0,0,0.95)]" />

          {/* Outline Capsule (Stroked Line) */}
          <div className="absolute right-[22%] w-[18vw] h-[85vh] min-w-[200px] rounded-full border border-emerald-500/20 bg-transparent" />

          {/* Capsule 2: Overlapping emerald-tinted capsule */}
          <div className="absolute right-[25%] w-[20vw] h-[95vh] min-w-[220px] rounded-full bg-gradient-to-b from-emerald-950/15 via-neutral-900/80 to-neutral-950/90 border border-emerald-500/10 shadow-[-15px_-15px_40px_rgba(0,0,0,0.95)]" />

          {/* Accent Line 2 */}
          <div className="absolute right-[28%] w-[1px] h-[120vh] bg-gradient-to-b from-transparent via-emerald-500/20 to-transparent" />

          {/* Capsule 3: Overlapping cyan-tinted capsule */}
          <div className="absolute right-[35%] w-[16vw] h-[85vh] min-w-[180px] rounded-full bg-gradient-to-b from-cyan-950/10 via-neutral-900/75 to-neutral-950/90 border border-cyan-500/10 shadow-[-15px_-15px_40px_rgba(0,0,0,0.95)]" />

          {/* Outline Capsule 2 */}
          <div className="absolute right-[42%] w-[12vw] h-[65vh] min-w-[130px] rounded-full border border-cyan-500/15 bg-transparent" />

          {/* Capsule 4: Outer smaller capsule */}
          <div className="absolute right-[45%] w-[10vw] h-[60vh] min-w-[110px] rounded-full bg-gradient-to-b from-neutral-900/85 to-neutral-950/90 border border-white/5 shadow-[-10px_-10px_30px_rgba(0,0,0,0.95)]" />

          {/* Accent Line 3 */}
          <div className="absolute right-[52%] w-[1px] h-[100vh] bg-gradient-to-b from-transparent via-cyan-500/15 to-transparent" />
        </div>

        {/* Mirrored Diagonal geometric capsules group (Bottom-Left, matching direction, higher position) */}
        <div className="absolute left-[-20%] bottom-[2%] w-[100vw] h-[100vh] min-w-[800px] min-h-[800px] rotate-[-40deg] transform-gpu">
          {/* Accent Line 1 */}
          <div className="absolute left-[5%] w-[1px] h-[150vh] bg-gradient-to-b from-transparent via-white/5 to-transparent" />

          {/* Capsule 1: Large primary dark capsule */}
          <div className="absolute left-[10%] w-[25vw] h-[120vh] min-w-[280px] rounded-full bg-gradient-to-b from-neutral-900/90 to-neutral-950/95 border border-white/5 shadow-[20px_20px_50px_rgba(0,0,0,0.95),-20px_-20px_50px_rgba(0,0,0,0.95)]" />

          {/* Outline Capsule (Stroked Line) */}
          <div className="absolute left-[22%] w-[18vw] h-[85vh] min-w-[200px] rounded-full border border-emerald-500/20 bg-transparent" />

          {/* Capsule 2: Overlapping emerald-tinted capsule */}
          <div className="absolute left-[25%] w-[20vw] h-[95vh] min-w-[220px] rounded-full bg-gradient-to-b from-emerald-950/15 via-neutral-900/80 to-neutral-950/90 border border-emerald-500/10 shadow-[15px_15px_40px_rgba(0,0,0,0.95)]" />

          {/* Accent Line 2 */}
          <div className="absolute left-[28%] w-[1px] h-[120vh] bg-gradient-to-b from-transparent via-emerald-500/20 to-transparent" />

          {/* Capsule 3: Overlapping cyan-tinted capsule */}
          <div className="absolute left-[35%] w-[16vw] h-[85vh] min-w-[180px] rounded-full bg-gradient-to-b from-cyan-950/10 via-neutral-900/75 to-neutral-950/90 border border-cyan-500/10 shadow-[15px_15px_40px_rgba(0,0,0,0.95)]" />

          {/* Outline Capsule 2 */}
          <div className="absolute left-[42%] w-[12vw] h-[65vh] min-w-[130px] rounded-full border border-cyan-500/15 bg-transparent" />

          {/* Capsule 4: Outer smaller capsule */}
          <div className="absolute left-[45%] w-[10vw] h-[60vh] min-w-[110px] rounded-full bg-gradient-to-b from-neutral-900/85 to-neutral-950/90 border border-white/5 shadow-[10px_10px_30px_rgba(0,0,0,0.95)]" />

          {/* Accent Line 3 */}
          <div className="absolute left-[52%] w-[1px] h-[100vh] bg-gradient-to-b from-transparent via-cyan-500/15 to-transparent" />
        </div>

        {/* Ambient Corner/Edge Glow Tints (to maintain theme depth and prevent plain black) */}
        <div className="absolute top-1/4 -right-32 w-[500px] h-[500px] rounded-full bg-emerald-500/5 blur-[120px]" />
        <div className="absolute bottom-1/4 -left-32 w-[500px] h-[500px] rounded-full bg-cyan-500/5 blur-[120px]" />
      </div>

      <div className='relative z-10 w-full max-w-7xl mx-auto px-6'>
        <div className='grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-12 items-center pt-8 lg:pt-14 mb-8 lg:mb-10'>
          
          {/* Left Column - Terminal Card */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1] }}
            className='lg:col-span-5 w-full flex justify-center will-change-transform'
          >
            <motion.div
              whileHover="hover"
              initial="initial"
              className="w-full max-w-[400px] bg-black/60 border border-white/10 rounded-2xl overflow-hidden shadow-[0_15px_35px_rgba(0,0,0,0.8)] backdrop-blur-md relative group"
              variants={{
                initial: { borderColor: "rgba(255, 255, 255, 0.1)", boxShadow: "0 15px 35px rgba(0,0,0,0.8)" },
                hover: { 
                  borderColor: "rgba(16, 185, 129, 0.4)", 
                  boxShadow: "0 20px 40px rgba(16,185,129,0.15)"
                }
              }}
              transition={{ type: "spring", stiffness: 220, damping: 20 }}
            >
              {/* Sliding shine glint effect */}
              <motion.span
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent z-20 pointer-events-none"
                initial={{ x: "-150%" }}
                variants={{
                  hover: { x: "150%" }
                }}
                transition={{ duration: 1.2, ease: [0.25, 1, 0.5, 1] }}
                style={{ skewX: -20 }}
              />

              {/* Terminal Window Header */}
              <div className='flex items-center justify-between px-5 py-3.5 bg-white/5 border-b border-white/5 relative z-10'>
                <div className='flex gap-2'>
                  <span className='w-3.5 h-3.5 rounded-full bg-red-500/80' />
                  <span className='w-3.5 h-3.5 rounded-full bg-yellow-500/80' />
                  <span className='w-3.5 h-3.5 rounded-full bg-green-500/80' />
                </div>
                <span className='text-[10px] font-mono tracking-widest text-gray-500 uppercase'>core-skills.json</span>
                <span className='w-10' />
              </div>

              {/* Terminal Body */}
              <div className='p-6 font-mono text-[12px] leading-relaxed text-gray-400 bg-[#060606] relative z-10'>
                <p className='text-emerald-400 mb-2'>
                  <span className='text-cyan-400'>nitin@system:~$</span> cat core-skills.json
                </p>
                <div className='text-gray-300 pl-4'>
                  <p className='text-gray-500'>{`{`}</p>
                  <p className='pl-4'>
                    <span className='text-cyan-400'>&quot;stack&quot;</span>: [<br />
                    {coreSkills.stack.map((item, idx) => (
                      <span key={item} className='pl-4 text-emerald-400'>
                        &quot;{item}&quot;{idx < coreSkills.stack.length - 1 ? ',' : ''}
                        <br />
                      </span>
                    ))}
                    <span className='text-gray-400'>]</span>,
                  </p>
                  <p className='pl-4'>
                    <span className='text-cyan-400'>&quot;focus&quot;</span>: [<br />
                    {coreSkills.focus.map((item, idx) => (
                      <span key={item} className='pl-4 text-emerald-400'>
                        &quot;{item}&quot;{idx < coreSkills.focus.length - 1 ? ',' : ''}
                        <br />
                      </span>
                    ))}
                    <span className='text-gray-400'>]</span>,
                  </p>
                  <p className='pl-4'>
                    <span className='text-cyan-400'>&quot;philosophy&quot;</span>: <span className='text-emerald-400'>&quot;{coreSkills.philosophy}&quot;</span>
                  </p>
                  <p className='text-gray-500'>{`}`}</p>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Column - Content */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1.0, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className='lg:col-span-7 flex flex-col will-change-transform text-center lg:text-left'
          >
            {/* Cyber Tag */}
            <div className='flex items-center gap-3 justify-center lg:justify-start mb-6'>
              <span className='w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_10px_#34d399]' />
              <span className='text-sm sm:text-base font-mono tracking-widest text-emerald-400 uppercase font-bold'>
                // 01. ABOUT ME
              </span>
            </div>

            {/* Catchphrase */}
            <h2 className='text-2xl sm:text-3xl font-extrabold text-transparent bg-clip-text bg-linear-to-r from-white via-neutral-100 to-neutral-400 tracking-tight leading-tight mb-6'>
              Discovering who I am and my developer journey.
            </h2>

            {/* Paragraph in a Glassmorphism Card */}
            <div className='p-6 sm:p-8 rounded-2xl bg-white/[0.03] border border-white/10 backdrop-blur-md shadow-[0_8px_32px_rgba(0,0,0,0.37)] text-sm sm:text-base text-gray-300 leading-relaxed text-left max-w-2xl mx-auto lg:mx-0 relative overflow-hidden group mb-6'>
              {/* Subtle top light sweep line */}
              <div className='absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-white/15 to-transparent' />
              <p>
                I am a passionate MERN Stack Developer, UI/UX Designer, and AI Enthusiast. I specialize in building sleek, scalable, and responsive web applications that merge flawless functionality with cutting-edge visual design. With a focus on modern frameworks, interactive motion paths, and clean component structures, I turn creative concepts into high-performance digital solutions.
              </p>
            </div>
          </motion.div>

        </div>

        {/* Counter Metrics at bottom and larger */}
        <div className='grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 md:gap-6 w-full pt-10 border-t border-white/5 relative z-10'>
          {metrics.map((metric, idx) => (
            <motion.div
              key={metric.label}
              whileHover={{ scale: 1.05, borderColor: "rgba(16, 185, 129, 0.3)", boxShadow: "0 15px 35px rgba(16, 185, 129, 0.08)" }}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ 
                initial: { type: "spring", stiffness: 260, damping: 18 },
                hover: { type: "spring", stiffness: 300, damping: 15 },
                delay: 0.1 * idx 
              }}
              className='flex flex-col items-center p-5 sm:p-6 bg-white/[0.02] border border-white/5 rounded-2xl text-center select-none relative group overflow-hidden'
            >
              {/* Subtle top indicator line */}
              <div className='absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-emerald-400/20 to-transparent group-hover:via-emerald-400/80 transition-all duration-500' />
              
              <span className={`text-4xl sm:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r ${metric.color} tracking-tight`}>
                <Counter value={metric.value} />
              </span>
              <span className='text-[10px] sm:text-xs font-bold text-gray-400 mt-3.5 tracking-widest uppercase'>
                {metric.label}
              </span>
            </motion.div>
          ))}
        </div>

        {/* Academic Timeline (Full Width) */}
        <div className='w-full mt-16 pt-12 border-t border-white/5 relative z-10' ref={timelineRef}>
          {/* Section tag */}
          <div className='flex flex-col items-center justify-center mb-12 text-center'>
            <div className='flex items-center gap-3 mb-4'>
              <span className='w-2.5 h-2.5 rounded-full bg-cyan-400 animate-pulse shadow-[0_0_10px_#22d3ee]' />
              <span className='text-sm sm:text-base font-mono tracking-widest text-cyan-400 uppercase font-bold'>
                // STUDY JOURNEY
              </span>
            </div>
            <h3 className='text-3xl font-extrabold text-white tracking-tight'>
              Academic Timeline
            </h3>
          </div>

          {/* Timeline centered track container */}
          <div className='relative w-full max-w-4xl mx-auto flex flex-col gap-16 py-4'>
            {/* Timeline Track Background Line */}
            <div className="absolute left-[15px] lg:left-1/2 -translate-x-1/2 top-4 bottom-4 w-[2px] bg-neutral-900" />
            
            {/* Glowing scroll-linked dynamic timeline progress line */}
            <motion.div 
              style={{ height: lineHeight }}
              className="absolute left-[15px] lg:left-1/2 -translate-x-1/2 top-4 w-[2px] bg-gradient-to-b from-emerald-500 via-teal-400 to-cyan-500 origin-top will-change-transform transform-gpu shadow-[0_0_8px_#34d399]"
            />

            {/* Milestone 1: 2022 (Right Side on Desktop, Left on Mobile) */}
            <div className="relative w-full flex flex-col lg:flex-row lg:justify-end items-start lg:items-center">
              {/* Node Icon on the line (🎓 emoji inside a styled badge) */}
              <motion.div 
                style={{
                  scale: node1Scale,
                  opacity: node1Opacity,
                  filter: node1Blur
                }}
                className="absolute left-[15px] lg:left-1/2 -translate-x-1/2 top-4 w-12 h-12 md:w-14 md:h-14 rounded-full bg-neutral-950 border-2 border-emerald-500 z-10 flex items-center justify-center shadow-[0_0_15px_#10b981] will-change-transform transform-gpu"
              >
                <span className="text-lg md:text-xl">🎓</span>
              </motion.div>
              
              {/* Card container */}
              <div className="w-full lg:w-1/2 pl-8 lg:pl-10">
                <motion.div
                  style={{
                    opacity: card1Opacity,
                    y: card1Y,
                    filter: card1Blur
                  }}
                  whileHover={{ scale: 1.02, borderColor: "rgba(16, 185, 129, 0.3)" }}
                  className='w-full p-5 sm:p-6 rounded-2xl bg-white/[0.02] border border-white/5 shadow-md backdrop-blur-md relative overflow-hidden group will-change-transform transform-gpu'
                >
                  <div className='absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-transparent via-emerald-400/20 to-transparent' />
                  <div className='flex items-center justify-between mb-3.5'>
                    <span className='px-2.5 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 font-mono text-[10px] font-bold'>
                      2022
                    </span>
                    <span className='text-[9px] text-gray-500 font-mono tracking-wider'>SECONDARY EDUCATION</span>
                  </div>
                  <h4 className='text-base font-bold text-white mb-1.5'>Higher Secondary Education</h4>
                  <p className='text-xs sm:text-sm text-gray-400 leading-relaxed text-left'>
                    Graduated with a stellar <span className='text-emerald-400 font-bold'>89%</span> score, establishing a strong foundation in science, mathematics, and analytic problem-solving.
                  </p>
                </motion.div>
              </div>
            </div>

            {/* Milestone 2: 2024 (Left Side on Desktop, Left on Mobile) */}
            <div className="relative w-full flex flex-col lg:flex-row-reverse lg:justify-end items-start lg:items-center">
              {/* Node Icon on the line (🏫 emoji inside a styled badge) */}
              <motion.div 
                style={{
                  scale: node2Scale,
                  opacity: node2Opacity,
                  filter: node2Blur
                }}
                className="absolute left-[15px] lg:left-1/2 -translate-x-1/2 top-4 w-12 h-12 md:w-14 md:h-14 rounded-full bg-neutral-950 border-2 border-cyan-500 z-10 flex items-center justify-center shadow-[0_0_15px_#22d3ee] will-change-transform transform-gpu"
              >
                <span className="text-lg md:text-xl">🏫</span>
              </motion.div>
              
              {/* Card container */}
              <div className="w-full lg:w-1/2 pl-8 lg:pr-10 lg:pl-0">
                <motion.div
                  style={{
                    opacity: card2Opacity,
                    y: card2Y,
                    filter: card2Blur
                  }}
                  whileHover={{ scale: 1.02, borderColor: "rgba(34, 211, 238, 0.3)" }}
                  className='w-full p-5 sm:p-6 rounded-2xl bg-white/[0.02] border border-white/5 shadow-md backdrop-blur-md relative overflow-hidden group will-change-transform transform-gpu'
                >
                  <div className='absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-transparent via-cyan-400/20 to-transparent' />
                  <div className='flex items-center justify-between mb-3.5'>
                    <span className='px-2.5 py-0.5 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 font-mono text-[10px] font-bold'>
                      2024
                    </span>
                    <span className='text-[9px] text-gray-500 font-mono tracking-wider'>GRADUATION / B.TECH</span>
                  </div>
                  <h4 className='text-base font-bold text-white mb-1.5'>Started B.Tech at VSSUT Burla</h4>
                  <p className='text-xs sm:text-sm text-gray-400 leading-relaxed text-left'>
                    Admitted to Veer Surendra Sai University of Technology (VSSUT), Burla. Actively studying computer science concepts, structures, and software engineering.
                  </p>
                </motion.div>
              </div>
            </div>
          </div>
        </div>

        {/* Beyond Coding (Full Width Grid below) */}
        <div className='w-full mt-24 pt-16 border-t border-white/5 relative z-10 beyond-coding-container'>
          {/* Section tag */}
          <div className='flex flex-col items-center justify-center mb-12 text-center'>
            <div className='flex items-center gap-3 mb-4'>
              <span className='w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_10px_#34d399]' />
              <span className='text-sm sm:text-base font-mono tracking-widest text-emerald-400 uppercase font-bold'>
                // BEYOND THE TERMINAL
              </span>
            </div>
            <h3 className='text-3xl font-extrabold text-white tracking-tight'>
              Beyond Coding
            </h3>
          </div>

          {/* Grid of Interests / Beyond Coding Cards (3 columns on lg, 2 columns on sm, 1 on xs) */}
          <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 w-full max-w-6xl mx-auto [perspective:1000px]'>
            {beyondCodingItems.map((item, idx) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: 0.08 * idx, ease: [0.16, 1, 0.3, 1] }}
                whileHover="hover"
                variants={{
                  hover: {
                    y: -6,
                    scale: 1.02,
                    rotateX: 2,
                    rotateY: -2,
                    borderColor: "rgba(16, 185, 129, 0.3)",
                    boxShadow: "0 20px 40px rgba(0, 0, 0, 0.5), 0 0 25px rgba(16, 185, 129, 0.12)"
                  }
                }}
                className='relative group cursor-target select-none flex flex-col p-5 bg-white/[0.015] border border-white/5 rounded-none transition-colors duration-300 hover:bg-white/[0.025] will-change-transform transform-gpu'
              >
                {/* Target Corner Brackets (now inside card, shifting with it on hover) */}
                {/* Top-Left */}
                <div className="absolute top-0 left-0 w-5 h-5 border-t-2 border-l-2 border-emerald-500/40 group-hover:border-emerald-400 group-hover:-translate-x-1.5 group-hover:-translate-y-1.5 transition-all duration-300 pointer-events-none z-30 shadow-[-2px_-2px_6px_rgba(52,211,153,0.1)]" />
                {/* Top-Right */}
                <div className="absolute top-0 right-0 w-5 h-5 border-t-2 border-r-2 border-emerald-500/40 group-hover:border-emerald-400 group-hover:translate-x-1.5 group-hover:-translate-y-1.5 transition-all duration-300 pointer-events-none z-30 shadow-[2px_-2px_6px_rgba(52,211,153,0.1)]" />
                {/* Bottom-Left */}
                <div className="absolute bottom-0 left-0 w-5 h-5 border-b-2 border-l-2 border-emerald-500/40 group-hover:border-emerald-400 group-hover:-translate-x-1.5 group-hover:translate-y-1.5 transition-all duration-300 pointer-events-none z-30 shadow-[-2px_2px_6px_rgba(52,211,153,0.1)]" />
                {/* Bottom-Right */}
                <div className="absolute bottom-0 right-0 w-5 h-5 border-b-2 border-r-2 border-emerald-500/40 group-hover:border-emerald-400 group-hover:translate-x-1.5 group-hover:translate-y-1.5 transition-all duration-300 pointer-events-none z-30 shadow-[2px_2px_6px_rgba(52,211,153,0.1)]" />

                {/* Inner Overlay Container for clipping shine & radial glow */}
                <div className="absolute inset-0 overflow-hidden pointer-events-none z-10">
                  {/* Diagonal light sweep shine */}
                  <motion.span
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent z-20"
                    initial={{ x: "-150%" }}
                    variants={{
                      hover: { x: "150%" }
                    }}
                    transition={{ duration: 1.0, ease: "easeInOut" }}
                    style={{ skewX: -20 }}
                  />

                  {/* Subtle radial active glow inside the card */}
                  <div className="absolute inset-0 bg-radial from-emerald-500/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </div>

                <div className='absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-emerald-400/10 to-transparent group-hover:via-emerald-400/40 transition-all duration-500 z-10' />
                
                <div className='flex items-center gap-3.5 mb-3 relative z-20'>
                  <motion.span 
                    className='text-2xl block'
                    variants={{
                      hover: { scale: 1.25, rotate: [0, -10, 10, -10, 10, 0] }
                    }}
                    transition={{ duration: 0.5 }}
                  >
                    {item.icon}
                  </motion.span>
                  <h4 className='text-sm sm:text-base font-bold text-gray-200 group-hover:text-emerald-400 transition-colors duration-300 text-left'>{item.title}</h4>
                </div>
                <p className='text-xs sm:text-sm text-gray-400/80 leading-relaxed text-left relative z-20 group-hover:text-gray-300 transition-colors duration-300'>{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default About