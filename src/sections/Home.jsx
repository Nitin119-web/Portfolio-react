import React from 'react'
import ParticlesBackground from '../components/ParticlesBackground'
import TypingText from '../components/TypingText'
import {motion} from 'framer-motion'
import heroImg from '../assets/hero-img.jpeg'

const socials = [
  {
    name: "GitHub",
    url: "https://github.com/Nitin119-web",
    color: "#24292e",
    icon: (
      <svg viewBox="0 0 24 24" className="w-5.5 h-5.5 fill-current">
        <path d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.464-1.11-1.464-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.831.092-.646.35-1.086.636-1.336-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.646.64.699 1.026 1.592 1.026 2.683 0 3.842-2.337 4.687-4.565 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.579.688.481C19.137 20.164 22 16.418 22 12c0-5.523-4.477-10-10-10z" />
      </svg>
    )
  },
  {
    name: "LinkedIn",
    url: "https://www.linkedin.com/in/nityananda-giri-716151361/",
    color: "#0077b5",
    icon: (
      <svg viewBox="0 0 24 24" className="w-5.5 h-5.5 fill-current">
        <path d="M19 19h-3v-5.604c0-3.368-4-3.113-4 0V19h-3V8h3v1.765c1.396-2.586 7-2.777 7 2.476V19z M6.5 19h-3V8h3v11z M5 5.232c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75z" />
      </svg>
    )
  },
  {
    name: "X",
    url: "https://x.com/Nityananda71320",
    color: "#000000",
    icon: (
      <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    )
  },
  {
    name: "Instagram",
    url: "https://www.instagram.com/nitinn.__01/",
    color: "#e1306c",
    fillBg: "linear-gradient(45deg, #405de6, #5b51db, #b33ab4, #c135b4, #e1306c, #fd1f1f)",
    icon: (
      <svg viewBox="0 0 16 16" className="w-5.5 h-5.5 fill-current">
        <path d="M8 0C5.829 0 5.556.01 4.703.048 3.85.088 3.269.222 2.76.42a3.9 3.9 0 0 0-1.417.923A3.9 3.9 0 0 0 .42 2.76C.222 3.268.087 3.85.048 4.7.01 5.555 0 5.827 0 8.001c0 2.172.01 2.444.048 3.297.04.852.174 1.433.372 1.942.205.526.478.972.923 1.417.444.445.89.719 1.416.923.51.198 1.09.333 1.942.372C5.555 15.99 5.827 16 8 16s2.444-.01 3.298-.048c.851-.04 1.434-.174 1.943-.372a3.9 3.9 0 0 0 1.416-.923c.445-.445.718-.891.923-1.417.197-.509.332-1.09.372-1.942C15.99 10.445 16 10.173 16 8s-.01-2.445-.048-3.299c-.04-.851-.175-1.433-.372-1.941a3.9 3.9 0 0 0-.923-1.417A3.9 3.9 0 0 0 13.24.42c-.51-.198-1.092-.333-1.943-.372C10.443.01 10.172 0 7.998 0zm-.717 1.442h.718c2.136 0 2.389.007 3.232.046.78.035 1.204.166 1.486.275.373.145.64.319.92.599s.453.546.598.92c.11.281.24.705.275 1.485.039.843.047 1.096.047 3.231s-.008 2.389-.047 3.232c-.035.78-.166 1.203-.275 1.485a2.5 2.5 0 0 1-.599.919c-.28.28-.546.453-.92.598-.28.11-.704.24-1.485.276-.843.038-1.096.047-3.232.047s-2.39-.009-3.233-.047c-.78-.036-1.203-.166-1.485-.276a2.5 2.5 0 0 1-.92-.598 2.5 2.5 0 0 1-.6-.92c-.109-.281-.24-.705-.275-1.485-.038-.843-.046-1.096-.046-3.233s.008-2.388.046-3.231c.036-.78.166-1.204.276-1.486.145-.373.319-.64.599-.92s.546-.453.92-.598c.282-.11.705-.24 1.485-.276.738-.034 1.024-.044 2.515-.045zm4.988 1.328a.96.96 0 1 0 0 1.92.96.96 0 0 0 0-1.92m-4.27 1.122a4.109 4.109 0 1 0 0 8.217 4.109 4.109 0 0 0 0-8.217m0 1.441a2.667 2.667 0 1 1 0 5.334 2.667 2.667 0 0 1 0-5.334" />
      </svg>
    )
  }
]

const Home = () => {
  return (
    <section id='home' className='w-full h-screen relative bg-black overflow-hidden'>
      <div style={{ width: '100%', height: '100vh', position: 'absolute' }}>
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
      </div>
      <div className='absolute inset-0'>
        <motion.div 
          className='absolute -top-30 -left-30
          w-[70vw] sm:w-[50vw] md:w-[40vw]
          h-[70vw] sm:h-[50vw] md:h-[40vw]
          max-w-[500px]
          max-h-[500px]
          rounded-full bg-gradient-to-r from-emerald-500 via-teal-400 to-cyan-500
          blur-[100px] sm:blur-[130px] md:blur-[150px]
          will-change-transform transform-gpu'
          initial={{ opacity: 0.2 }}
          animate={{
            opacity: [0.2, 0.45, 0.2],
            scale: [0.95, 1.05, 0.95]
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div 
          className='absolute -bottom-20 -right-20
          w-[70vw] sm:w-[50vw] md:w-[40vw]
          h-[70vw] sm:h-[50vw] md:h-[40vw]
          max-w-[500px]
          max-h-[500px]
          rounded-full bg-gradient-to-r from-emerald-500 via-teal-400 to-cyan-500
          blur-[100px] sm:blur-[130px] md:blur-[150px]
          will-change-transform transform-gpu'
          initial={{ opacity: 0.2 }}
          animate={{
            opacity: [0.2, 0.45, 0.2],
            scale: [0.95, 1.05, 0.95]
          }}
          transition={{
            duration: 2,
            delay: 0.5,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      </div>
      <div className='relative z-10 h-full w-full max-w-7xl mx-auto px-6 flex items-center justify-center lg:justify-between'>
        <div className='grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center w-full relative z-10 translate-y-6 sm:translate-y-8 md:translate-y-10'>
          
          {/* Left Column (Content) */}
          <div className='lg:col-span-7 flex flex-col justify-center text-center lg:text-left w-full max-w-[44rem] mx-auto lg:mx-0'>
            <TypingText />
            <motion.h1 className='text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-transparent bg-clip-text bg-linear-to-r from-[#1cd8d2] via-[#00bf8f] to-[#302b63] drop-shadow-lg will-change-transform'
            initial={{opacity:0,y:40}}
            animate={{opacity:1,y:0}}
            transition={{duration:1.2, ease: [0.16, 1, 0.3, 1]}}>Hello I'm
              <br/>
              <span className='text-white font-bold text-5xl sm:text-6xl md:text-7xl lg:text-8xl lg:whitespace-nowrap'>Nityananda Giri</span>
            </motion.h1>
            <motion.p className='mt-13 text-base sm:text-lg md:text-xl text-gray-400 max-w-2xl mx-auto lg:mx-0 will-change-transform'
            initial={{opacity:0,y:20}}
            animate={{opacity:1,y:0}}
            transition={{duration:1.0, delay:0.2, ease: [0.16, 1, 0.3, 1]}}>
              I turn complex ideas into seamless, high-impact web experience  building modern, scaleble and lightning-fast appplication that make a difference.
            </motion.p>
            <motion.div 
              className='flex flex-wrap items-center gap-8 mt-12 justify-center lg:justify-start will-change-transform'
              initial={{opacity:0,y:20}}
              animate={{opacity:1,y:0}}
              transition={{duration:1.0, delay:0.35, ease: [0.16, 1, 0.3, 1]}}
            >
              {/* View My Work Button */}
              <motion.div
                whileHover="hover"
                initial="initial"
                className="relative cursor-pointer select-none"
              >
                {/* Outer borders brackets */}
                <motion.div
                  variants={{
                    initial: { scaleX: 1, scaleY: 1, borderColor: "rgba(255, 255, 255, 0.15)" },
                    hover: { scaleX: 1.04, scaleY: 1.08, borderColor: "rgba(16, 185, 129, 0.5)" }
                  }}
                  transition={{ type: "spring", stiffness: 220, damping: 20 }}
                  className="absolute top-[-5px] left-[-5px] right-[-5px] h-[50%] border border-b-0 pointer-events-none"
                />
                <motion.div
                  variants={{
                    initial: { scaleX: 1, scaleY: 1, borderColor: "rgba(255, 255, 255, 0.15)" },
                    hover: { scaleX: 1.04, scaleY: 1.08, borderColor: "rgba(16, 185, 129, 0.5)" }
                  }}
                  transition={{ type: "spring", stiffness: 220, damping: 20 }}
                  className="absolute bottom-[-5px] left-[-5px] right-[-5px] h-[50%] border border-t-0 pointer-events-none"
                />

                <a
                  href="#projects"
                  className="relative inline-flex items-center gap-2 px-8 py-3.5 text-[13px] font-bold tracking-wider uppercase text-black border border-emerald-500 overflow-hidden"
                >
                  {/* Animated Live Gradient Background (Default) */}
                  <motion.div
                    className="absolute inset-0 -z-10"
                    style={{
                      background: "linear-gradient(270deg, #10b981, #059669, #06b6d4, #10b981)",
                      backgroundSize: "300% 300%",
                    }}
                    animate={{
                      backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
                    }}
                    transition={{
                      duration: 6,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  />

                  {/* Hover Gradient Slide Background */}
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-emerald-500 to-cyan-500 -z-10"
                    initial={{ x: "-110%" }}
                    variants={{
                      hover: { x: 0 }
                    }}
                    transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                    style={{ skewX: -20, width: "130%", left: "-15%" }}
                  />

                  {/* Sliding shine glint effect */}
                  <motion.span
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent z-20"
                    initial={{ x: "-150%" }}
                    variants={{
                      hover: { x: "150%" }
                    }}
                    transition={{ duration: 1.1, ease: [0.25, 1, 0.5, 1] }}
                    style={{ skewX: -20 }}
                  />

                  {/* Corner highlights */}
                  <motion.div 
                    className="absolute top-[-1px] left-[-1px] w-1 h-1 bg-[#080808] z-20 border-t border-l border-emerald-500"
                    variants={{ hover: { backgroundColor: "#ffffff", borderColor: "#ffffff" } }}
                  />
                  <motion.div 
                    className="absolute bottom-[-1px] right-[-1px] w-1.5 h-1.5 bg-emerald-500 z-20"
                    variants={{ hover: { backgroundColor: "#ffffff" } }}
                  />

                  <span className="relative z-10">View My Work</span>
                  <motion.svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    variants={{
                      initial: { rotate: 0, x: 0 },
                      hover: { rotate: 45, x: 4 }
                    }}
                    transition={{ type: "spring", stiffness: 300, damping: 15 }}
                    className="w-5.5 h-5.5 text-black relative z-10"
                  >
                    <line x1="7" y1="17" x2="17" y2="7" />
                    <polyline points="7 7 17 7 17 17" />
                  </motion.svg>
                </a>
              </motion.div>

              {/* My Resume Button */}
              <motion.div
                whileHover="hover"
                initial="initial"
                className="relative cursor-pointer select-none"
              >
                {/* Outer borders brackets */}
                <motion.div
                  variants={{
                    initial: { scaleX: 1, scaleY: 1, borderColor: "rgba(255, 255, 255, 0.15)" },
                    hover: { scaleX: 1.04, scaleY: 1.08, borderColor: "rgba(6, 182, 212, 0.5)" }
                  }}
                  transition={{ type: "spring", stiffness: 220, damping: 20 }}
                  className="absolute top-[-5px] left-[-5px] right-[-5px] h-[50%] border border-b-0 pointer-events-none"
                />
                <motion.div
                  variants={{
                    initial: { scaleX: 1, scaleY: 1, borderColor: "rgba(255, 255, 255, 0.15)" },
                    hover: { scaleX: 1.04, scaleY: 1.08, borderColor: "rgba(6, 182, 212, 0.5)" }
                  }}
                  transition={{ type: "spring", stiffness: 220, damping: 20 }}
                  className="absolute bottom-[-5px] left-[-5px] right-[-5px] h-[50%] border border-t-0 pointer-events-none"
                />

                <a
                  href="/My Resume.pdf"
                  download="Nityananda_Giri_Resume.pdf"
                  className="relative inline-flex items-center gap-2 px-8 py-3.5 text-[13px] font-bold tracking-wider uppercase border border-cyan-500/30 bg-transparent overflow-hidden"
                >
                  {/* Hover Background Slide */}
                  <motion.div
                    className="absolute inset-0 bg-cyan-500 -z-10"
                    initial={{ x: "-110%" }}
                    variants={{
                      hover: { x: 0 }
                    }}
                    transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                    style={{ skewX: -20, width: "130%", left: "-15%" }}
                  />

                  {/* Sliding shine glint effect */}
                  <motion.span
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent z-20"
                    initial={{ x: "-150%" }}
                    variants={{
                      hover: { x: "150%" }
                    }}
                    transition={{ duration: 1.1, ease: [0.25, 1, 0.5, 1] }}
                    style={{ skewX: -20 }}
                  />

                  {/* Corner highlights */}
                  <motion.div 
                    className="absolute top-[-1px] left-[-1px] w-1 h-1 bg-[#080808] z-20 border-t border-l border-cyan-500/30"
                    variants={{ hover: { backgroundColor: "#ffffff", borderColor: "#ffffff" } }}
                  />
                  <motion.div 
                    className="absolute bottom-[-1px] right-[-1px] w-1.5 h-1.5 bg-cyan-500 z-20"
                    variants={{ hover: { backgroundColor: "#ffffff" } }}
                  />

                  <motion.span
                    variants={{
                      initial: { color: "#ffffff" },
                      hover: { color: "#000000" }
                    }}
                    transition={{ duration: 0.3 }}
                    className="relative z-10"
                  >
                    My Resume
                  </motion.span>
                  <motion.svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    variants={{
                      initial: { color: "#ffffff", rotate: 0, x: 0 },
                      hover: { color: "#000000", rotate: 45, x: 4 }
                    }}
                    transition={{ type: "spring", stiffness: 300, damping: 15 }}
                    className="w-5.5 h-5.5 relative z-10"
                  >
                    <line x1="7" y1="17" x2="17" y2="7" />
                    <polyline points="7 7 17 7 17 17" />
                  </motion.svg>
                </a>
              </motion.div>
            </motion.div>

            {/* Social Media Icons */}
            <motion.div 
              className="mt-10 flex items-center justify-center lg:justify-start will-change-transform"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.0, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
            >
              <ul className="flex items-center gap-5">
                {socials.map((social) => (
                  <motion.li
                    key={social.name}
                    className="relative"
                    initial="initial"
                    whileHover="hover"
                  >
                    {/* Social Link Button */}
                    <motion.a
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.name}
                      whileTap={{ scale: 0.95 }}
                      variants={{
                        initial: { scale: 1, borderColor: "rgba(255, 255, 255, 0.15)" },
                        hover: { 
                          scale: 1.08, 
                          borderColor: social.color,
                          boxShadow: `0px 8px 20px ${social.color}44` 
                        }
                      }}
                      transition={{ type: "spring", stiffness: 220, damping: 18 }}
                      className="relative overflow-hidden flex justify-center items-center w-[50px] h-[50px] rounded-full text-white bg-transparent border cursor-pointer select-none"
                    >
                      {/* Expanding fill effect */}
                      <motion.div
                        className="absolute bottom-0 left-0 w-full -z-10"
                        style={{ background: social.fillBg || social.color }}
                        variants={{
                          initial: { height: "0%" },
                          hover: { height: "100%" }
                        }}
                        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                      />

                      {/* Sliding shine glint effect */}
                      <motion.span
                        className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent z-20"
                        initial={{ x: "-150%" }}
                        variants={{
                          hover: { x: "150%" }
                        }}
                        transition={{ duration: 0.85, ease: [0.25, 1, 0.5, 1] }}
                        style={{ skewX: -20 }}
                      />

                      {/* Icon */}
                      <motion.div
                        className="relative z-10 flex items-center justify-center text-white"
                        variants={{
                          initial: { scale: 1 },
                          hover: { scale: 1.15 }
                        }}
                        transition={{ type: "spring", stiffness: 220, damping: 15 }}
                      >
                        {social.icon}
                      </motion.div>
                    </motion.a>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          </div>

          {/* Right Column (Hero Image) */}
          <motion.div
            initial={{ opacity: 0, x: 50, scale: 0.95 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ duration: 1.4, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className='lg:col-span-5 hidden lg:flex justify-center items-center relative w-full lg:translate-x-12 will-change-transform'
          >
            {/* Background Glow */}
            <motion.div 
              className="absolute w-[120%] h-[120%] bg-gradient-to-r from-emerald-500/20 to-cyan-500/20 rounded-full blur-3xl pointer-events-none will-change-transform transform-gpu" 
              animate={{
                opacity: [0.45, 0.65, 0.45],
                scale: [0.98, 1.02, 0.98],
              }}
              transition={{
                duration: 8,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />

            {/* Orbit Ring 1 (Dashed Cyan - Outer) */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
              className="absolute w-[31rem] h-[31rem] rounded-full border border-dashed border-cyan-400/35 pointer-events-none z-0"
            />

            {/* Orbit Ring 2 (Emerald Curved Arcs - Inner) */}
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
              className="absolute w-[29rem] h-[29rem] rounded-full border border-emerald-400/45 border-t-transparent border-b-transparent pointer-events-none z-0"
            />

            {/* Image Circle Wrapper */}
            <motion.div
              animate={{
                y: [0, -12, 0],
              }}
              transition={{
                duration: 7,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="relative w-[27rem] h-[27rem] rounded-full border-2 border-emerald-400/30 p-1 bg-black/40 backdrop-blur-md shadow-[0_15px_35px_rgba(0,0,0,0.6)] flex items-center justify-center z-10 group overflow-hidden"
            >
              {/* Spinning gradient border overlay inside circle */}
              <div className="absolute inset-0 bg-gradient-to-tr from-emerald-500/20 via-transparent to-cyan-500/20 opacity-60 rounded-full pointer-events-none" />

              {/* Crop circle */}
              <div className="w-full h-full rounded-full overflow-hidden relative z-10 border border-white/10">
                <img 
                  src={heroImg} 
                  alt="Nityananda Giri" 
                  className="w-full h-full object-cover object-top scale-102 group-hover:scale-105 transition-transform duration-700 ease-out select-none pointer-events-none"
                />
                
                {/* Subtle scanning cyber grid lines */}
                <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.2)_50%)] bg-[size:100%_4px] pointer-events-none opacity-15" />
              </div>
            </motion.div>

            {/* Futuristic floating coordinate tag */}
            <div className="absolute -bottom-6 right-8 bg-black/75 border border-cyan-500/30 px-3 py-1 rounded-md text-[9px] font-mono tracking-widest text-cyan-400 shadow-md backdrop-blur-sm pointer-events-none select-none z-20">
              SYS.LOC: //NITIN_GIRI_
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  )
}

export default Home