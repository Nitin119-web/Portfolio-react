import React, { useState, useEffect } from 'react'
import { FaGithub, FaLinkedin, FaInstagram, FaEnvelope, FaChevronUp } from 'react-icons/fa'
import { motion } from 'framer-motion'

const Footer = () => {
  const currentYear = new Date().getFullYear()
  const [isVisible, setIsVisible] = useState(false)

  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  useEffect(() => {
    const toggleVisibility = () => {
      const aboutSection = document.getElementById('about')
      if (aboutSection) {
        const rect = aboutSection.getBoundingClientRect()
        if (rect.top <= 200) {
          setIsVisible(true)
        } else {
          setIsVisible(false)
        }
      } else {
        if (window.scrollY > 400) {
          setIsVisible(true)
        } else {
          setIsVisible(false)
        }
      }
    }

    window.addEventListener('scroll', toggleVisibility, { passive: true })
    toggleVisibility()

    return () => window.removeEventListener('scroll', toggleVisibility)
  }, [])

  return (
    <footer className="relative w-full bg-[#030303] border-t border-white/5 pt-16 pb-8 overflow-hidden z-20">
      {/* Ambient background glow */}
      <div 
        className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-40 pointer-events-none opacity-50"
        style={{
          background: 'radial-gradient(ellipse 60% 40% at center top, rgba(0, 191, 143, 0.08) 0%, transparent 80%)',
          filter: 'blur(40px)'
        }}
      />

      <div className="max-w-7xl mx-auto px-6 relative z-10 flex flex-col gap-12">
        
        {/* Main Footer Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 items-start">
          
          {/* Column 1: Brand Info */}
          <div className="flex flex-col gap-4 text-left">
            <a
              href="#home"
              onClick={handleScrollToTop}
              className="inline-flex items-center gap-4 font-bold text-3xl sm:text-4xl tracking-wider text-white select-none group"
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
                className="relative flex items-center justify-center w-14 h-14 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 shadow-[0_0_20px_rgba(16,185,129,0.25)] group-hover:border-cyan-500/30 group-hover:shadow-[0_0_20px_rgba(6,182,212,0.25)] transition-all duration-500 overflow-hidden"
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
                  className="w-7 h-7 text-emerald-400 group-hover:text-cyan-400 transition-colors duration-500 relative z-10"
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
            <p className="text-sm text-white/50 max-w-xs leading-relaxed">
              Designing and building high-fidelity web applications, elegant interfaces, and premium digital experiences.
            </p>
            <div className="flex items-center gap-3 mt-2">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-xs font-mono text-white/45 tracking-wider uppercase select-none">
                Systems operational // 2026
              </span>
            </div>
          </div>

          {/* Column 2: Navigation Links */}
          <div className="flex flex-col gap-4 text-left">
            <h4 className="text-xs font-mono font-bold uppercase tracking-widest text-[#00bf8f]">
              // Navigation
            </h4>
            <div className="grid grid-cols-2 gap-y-2.5 gap-x-4 max-w-xs text-sm">
              <a href="#home" className="text-white/60 hover:text-[#00bf8f] transition-colors duration-300 font-mono text-xs uppercase tracking-wider">// Home</a>
              <a href="#about" className="text-white/60 hover:text-[#00bf8f] transition-colors duration-300 font-mono text-xs uppercase tracking-wider">// About</a>
              <a href="#skills" className="text-white/60 hover:text-[#00bf8f] transition-colors duration-300 font-mono text-xs uppercase tracking-wider">// Skills</a>
              <a href="#projects" className="text-white/60 hover:text-[#00bf8f] transition-colors duration-300 font-mono text-xs uppercase tracking-wider">// Projects</a>
              <a href="#certifications" className="text-white/60 hover:text-[#00bf8f] transition-colors duration-300 font-mono text-xs uppercase tracking-wider">// Credentials</a>
              <a href="#contact" className="text-white/60 hover:text-[#00bf8f] transition-colors duration-300 font-mono text-xs uppercase tracking-wider">// Contact</a>
            </div>
          </div>

          {/* Column 3: Social Connectivity */}
          <div className="flex flex-col gap-4 text-left">
            <h4 className="text-xs font-mono font-bold uppercase tracking-widest text-[#00bf8f]">
              // Connectivity
            </h4>
            <p className="text-sm text-white/50 leading-relaxed">
              Let&apos;s build something together. Connect with me across platforms:
            </p>
            <style>{`
              .footer-socials {
                display: flex;
                flex-wrap: wrap;
                align-items: center;
                gap: 20px;
              }

              .footer-socials .icon {
                display: inline-flex;
                width: 52px;
                height: 52px;
                text-decoration: none;
                outline: 2px solid rgba(255, 255, 255, 0.2);
                border-radius: 50%;
                transition-property: outline-offset, outline-color, background-color, color;
                transition-duration: 0.25s;
                color: rgba(255, 255, 255, 0.7);
                align-items: center;
                justify-content: center;
              }

              .footer-socials .icon:hover {
                outline-offset: 4px;
                color: white;
              }

              .footer-socials .icon svg {
                width: 20px;
                height: 20px;
                transition: transform 0.2s ease;
              }

              .footer-socials .icon:hover svg {
                animation: icon-shake 0.25s ease-in-out;
              }

              .footer-socials .icon-github:hover {
                background-color: #333333;
                outline-color: #333333;
              }

              .footer-socials .icon-linkedin:hover {
                background-color: #0a66c2;
                outline-color: #0a66c2;
              }

              .footer-socials .icon-x:hover {
                background-color: #000000;
                outline-color: #000000;
              }

              .footer-socials .icon-instagram:hover {
                background-color: #e1306c;
                outline-color: #e1306c;
              }

              .footer-socials .icon-email:hover {
                background-color: #00bf8f;
                outline-color: #00bf8f;
              }

              @keyframes icon-shake {
                10% {
                  transform: rotate(15deg);
                }
                20% {
                  transform: rotate(-15deg);
                }
                30% {
                  transform: rotate(10deg);
                }
                40% {
                  transform: rotate(-10deg);
                }
                50% {
                  transform: rotate(0deg);
                }
              }

              /* --- Back to Top Button --- */
              .scroll-top-wrapper {
                position: fixed;
                bottom: 1.5rem;
                right: 1.5rem;
                width: 50px;
                height: 50px;
                z-index: 50;
                display: flex;
                align-items: center;
                justify-content: center;
                opacity: 0;
                pointer-events: none;
                transition: opacity 0.3s ease, transform 0.3s ease;
                transform: scale(0.8);
              }

              @media (min-width: 640px) {
                .scroll-top-wrapper {
                  bottom: 2.5rem;
                  right: 2.5rem;
                }
              }

              .scroll-top-wrapper.visible {
                opacity: 1;
                pointer-events: auto;
                transform: scale(1);
              }

              .scroll-top-btn {
                position: absolute;
                left: 50%;
                top: 50%;
                transform: translate(-50%, -50%);
                width: 50px;
                height: 50px;
                border-radius: 50%;
                background-color: #141414;
                border: 1px solid rgba(255, 255, 255, 0.1);
                font-weight: 600;
                display: flex;
                align-items: center;
                justify-content: center;
                box-shadow: 0px 0px 0px 4px rgba(0, 191, 143, 0.15);
                cursor: pointer;
                transition-duration: 0.3s;
                overflow: hidden;
              }

              .scroll-top-btn .svgIcon {
                width: 12px;
                height: 12px;
                transition-duration: 0.3s;
              }

              .scroll-top-btn .svgIcon path {
                fill: white;
                transition: fill 0.3s ease;
              }

              .scroll-top-btn:hover {
                width: 140px;
                border-radius: 50px;
                transition-duration: 0.3s;
                background-color: #00bf8f;
                border-color: #00bf8f;
                box-shadow: 0px 0px 15px rgba(0, 191, 143, 0.4);
                align-items: center;
              }

              .scroll-top-btn:hover .svgIcon {
                transition-duration: 0.3s;
                transform: translateY(-40px);
                opacity: 0;
              }

              .scroll-top-btn::before {
                position: absolute;
                left: 50%;
                top: 50%;
                transform: translate(-50%, -50%) translateY(20px);
                content: "Back to Top";
                color: #030303;
                font-family: inherit;
                font-size: 11px;
                font-weight: 700;
                text-transform: uppercase;
                letter-spacing: 0.05em;
                opacity: 0;
                white-space: nowrap;
                transition: transform 0.3s ease, opacity 0.3s ease;
              }

              .scroll-top-btn:hover::before {
                opacity: 1;
                transform: translate(-50%, -50%);
                transition-duration: 0.3s;
              }
            `}</style>

            <div className="footer-socials mt-1">
              <a 
                href="https://github.com/Nitin119-web" 
                target="_blank" 
                rel="noopener noreferrer"
                className="icon icon-github"
                title="GitHub"
              >
                <FaGithub />
              </a>
              <a 
                href="https://www.linkedin.com/in/nityananda-giri-716151361/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="icon icon-linkedin"
                title="LinkedIn"
              >
                <FaLinkedin />
              </a>
              <a 
                href="https://x.com/Nityananda71320" 
                target="_blank" 
                rel="noopener noreferrer"
                className="icon icon-x"
                title="X"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" style={{ width: '18px', height: '18px' }}>
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
              <a 
                href="https://www.instagram.com/nitinn.__01/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="icon icon-instagram"
                title="Instagram"
              >
                <FaInstagram />
              </a>
              <a 
                href="mailto:chintu2412005@gmail.com" 
                className="icon icon-email"
                title="Email"
              >
                <FaEnvelope />
              </a>
            </div>
          </div>

        </div>

        {/* Divider */}
        <div className="w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

        {/* Bottom copyright & scroll row */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-6">
          <div className="flex flex-col sm:flex-row items-center gap-2 text-xs text-white/40">
            <span>&copy; {currentYear} Nitin. All rights reserved.</span>
            <span className="hidden sm:inline text-white/10">|</span>
            <span className="font-mono text-[10px] tracking-widest text-[#1cd8d2]/70 uppercase">
              Secure Interface v1.0.4
            </span>
          </div>
          
          <div className={`scroll-top-wrapper ${isVisible ? 'visible' : ''}`}>
            <button 
              onClick={handleScrollToTop}
              className="scroll-top-btn"
              aria-label="Back to Top"
            >
              <svg className="svgIcon" viewBox="0 0 384 512">
                <path d="M214.6 41.4c-12.5-12.5-32.8-12.5-45.3 0l-160 160c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L160 141.2V448c0 17.7 14.3 32 32 32s32-14.3 32-32V141.2L329.4 246.6c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3l-160-160z" />
              </svg>
            </button>
          </div>
        </div>

      </div>
    </footer>
  )
}

export default Footer