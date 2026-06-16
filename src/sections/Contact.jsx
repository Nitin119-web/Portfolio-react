import React, { useState, useRef } from 'react'
import ShapeGrid from '../components/ShapeGrid'
import { FaEnvelope, FaPaperPlane } from 'react-icons/fa'
import emailjs from '@emailjs/browser'

const Contact = () => {
  const [formData, setFormData] = useState({ firstName: '', lastName: '', email: '', relatedTo: 'General Inquiry', message: '' })
  const [sending, setSending] = useState(false)
  const [sent, setSent] = useState(false)
  const [focused, setFocused] = useState(null)

  const handleChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setSending(true)

    const templateParams = {
      from_name: `${formData.firstName} ${formData.lastName}`,
      from_email: formData.email,
      related_to: formData.relatedTo,
      message: formData.message,
      to_email: 'chintu2412005@gmail.com'
    }

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID || 'service_xxxxxx'
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID || 'template_xxxxxx'
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY || 'your_public_key'

    emailjs.send(serviceId, templateId, templateParams, publicKey)
      .then((response) => {
        console.log('Email sent successfully!', response.status, response.text)
        setSending(false)
        setSent(true)
        setFormData({ firstName: '', lastName: '', email: '', relatedTo: 'General Inquiry', message: '' })
        setTimeout(() => setSent(false), 4000)
      })
      .catch((err) => {
        console.error('Failed to send email:', err)
        setSending(false)
        alert('Transmission Failed: Please verify your EmailJS configurations in the .env file.')
      })
  }

  return (
    <section
      id="contact"
      className="relative w-full min-h-screen flex flex-col items-center justify-center overflow-hidden bg-black border-b border-white/5"
      style={{ isolation: 'isolate' }}
    >
      {/* ShapeGrid Background */}
      <div className="absolute inset-0 z-0 pointer-events-auto">
        <ShapeGrid
          speed={0.8}
          squareSize={44}
          direction="diagonal"
          borderColor="#1a1a2e"
          hoverFillColor="#0d2b25"
          shape="square"
          hoverTrailAmount={3}
        />
      </div>

      {/* Glow orbs */}
      <div
        className="absolute inset-0 z-10 pointer-events-none"
        style={{
          background: 'radial-gradient(circle at center, rgba(0,191,143,0.06) 0%, transparent 85%)',
          filter: 'blur(60px)',
        }}
      />

      {/* Content */}
      <div className="relative z-20 w-full max-w-7xl mx-auto px-6 py-20 flex flex-col items-center gap-16">

        {/* Header */}
        <div className="flex flex-col items-center gap-4 text-center">
          <div className="flex items-center gap-2 px-4 py-1.5 rounded-full border border-teal-500/30 bg-teal-500/5 text-teal-400 text-xs tracking-widest uppercase font-semibold">
            <FaEnvelope size={11} />
            Let&apos;s Connect
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold text-white leading-tight">
            Get In{' '}
            <span
              style={{
                background: 'linear-gradient(135deg, #00bf8f 0%, #1cd8d2 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              Touch
            </span>
          </h2>
          <p className="text-white/50 max-w-md text-sm leading-relaxed">
            Have a project in mind, a question, or just want to say hi? My inbox is always open. I&apos;ll get back to you as soon as possible.
          </p>
        </div>

        {/* Cards row */}
        <div className="w-full grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">

          {/* Left — Info + Socials */}
          <div className="flex flex-col gap-6">
            <style>{`
              .ticket-canvas {
                width: 100%;
                display: flex;
                align-items: center;
                justify-content: flex-start;
              }

              .ticket-wrapper {
                --t-bg: #070707;
                --t-bg-light: #121212;
                --t-accent: #00bf8f;
                --t-accent-glow: rgba(0, 191, 143, 0.3);
                --t-text-main: #f8fafc;
                --t-text-muted: rgba(255, 255, 255, 0.45);
                font-size: 14px;
                perspective: 1000px;
                display: inline-block;
                width: 100%;
              }

              .ticket {
                position: relative;
                width: 100%;
                max-width: 28em;
                margin: 0;
                color: var(--t-text-main);
                font-family: "Space Grotesk", "Segoe UI", system-ui, sans-serif;
                transform-style: preserve-3d;
                transition:
                  transform 0.6s cubic-bezier(0.23, 1, 0.32, 1),
                  box-shadow 0.6s ease;
                box-shadow:
                  0 20px 40px rgba(0, 0, 0, 0.8),
                  0 0 0 1px rgba(255, 255, 255, 0.05);
                background: transparent;
                filter: drop-shadow(0px 0px 10px rgba(0, 0, 0, 0.5));
                border-radius: 1em;
              }

              .ticket-wrapper:hover .ticket {
                transform: rotateX(5deg) rotateY(-8deg) scale(1.02);
                box-shadow:
                  20px 20px 40px rgba(0, 0, 0, 0.6),
                  0 0 0 1px rgba(0, 191, 143, 0.25),
                  -5px -5px 20px var(--t-accent-glow);
              }

              .ticket::after {
                content: "";
                position: absolute;
                inset: 0;
                border-radius: 1em;
                pointer-events: none;
                background: linear-gradient(
                  115deg,
                  transparent 0%,
                  transparent 35%,
                  rgba(255, 255, 255, 0.05) 40%,
                  rgba(255, 255, 255, 0.4) 48%,
                  rgba(255, 255, 255, 0.55) 50%,
                  rgba(255, 255, 255, 0.4) 52%,
                  rgba(255, 255, 255, 0.05) 60%,
                  transparent 65%,
                  transparent 100%
                );
                z-index: 10;
                background-size: 300% 300%;
                background-position: 100% 100%;
                transition: background-position 1.5s cubic-bezier(0.23, 1, 0.32, 1);
                mix-blend-mode: overlay;
              }

              .ticket-wrapper:hover .ticket::after {
                background-position: 0% 0%;
              }

              .t-main {
                padding: 2.2em;
                position: relative;
                overflow: hidden;
                background: linear-gradient(
                  135deg,
                  #050505 0%,
                  #1d1d22 25%,
                  #070708 50%,
                  #2c2c34 75%,
                  #030304 100%
                );
                border-top-left-radius: 1em;
                border-top-right-radius: 1em;
                border-left: 1px solid rgba(255, 255, 255, 0.09);
                border-right: 1px solid rgba(255, 255, 255, 0.09);
                border-top: 1px solid rgba(255, 255, 255, 0.09);

                -webkit-mask-image: 
                  radial-gradient(circle at bottom left, transparent 1em, #fff 1.05em),
                  radial-gradient(circle at bottom right, transparent 1em, #fff 1.05em);
                -webkit-mask-size: 51% 100%;
                -webkit-mask-position: bottom left, bottom right;
                -webkit-mask-repeat: no-repeat;

                mask-image: 
                  radial-gradient(circle at bottom left, transparent 1em, #fff 1.05em),
                  radial-gradient(circle at bottom right, transparent 1em, #fff 1.05em);
                mask-size: 51% 100%;
                mask-position: bottom left, bottom right;
                mask-repeat: no-repeat;
              }

              .t-main::after {
                content: "";
                position: absolute;
                top: 0;
                left: 0;
                right: 0;
                bottom: 0;
                background-image: linear-gradient(
                    rgba(0, 191, 143, 0.08) 1px,
                    transparent 1px
                  ),
                  linear-gradient(90deg, rgba(0, 191, 143, 0.08) 1px, transparent 1px);
                background-size: 2em 2em;
                opacity: 0.6;
                z-index: 0;
                pointer-events: none;
                transform: perspective(500px) rotateX(20deg) scale(1.5);
                animation: grid-scroll 25s linear infinite;
              }

              @keyframes grid-scroll {
                0% {
                  background-position: 0 0;
                }
                100% {
                  background-position: 0 4em;
                }
              }

              .t-content {
                position: relative;
                z-index: 1;
              }

              .t-header {
                display: flex;
                justify-content: space-between;
                align-items: flex-start;
                margin-bottom: 2em;
              }

              .t-logo {
                display: flex;
                align-items: center;
                gap: 0.5em;
                font-weight: 900;
                font-size: 1.1em;
                letter-spacing: 0.05em;
                color: #fff;
              }

              .t-logo svg {
                width: 1.4em;
                height: 1.4em;
                fill: var(--t-accent);
                filter: drop-shadow(0 0 5px var(--t-accent));
                animation: logo-pulse 3s ease-in-out infinite alternate;
              }

              @keyframes logo-pulse {
                0% {
                  filter: drop-shadow(0 0 2px var(--t-accent));
                }
                100% {
                  filter: drop-shadow(0 0 10px var(--t-accent)) brightness(1.2);
                }
              }

              .t-type {
                font-size: 0.65em;
                text-transform: uppercase;
                letter-spacing: 0.15em;
                color: var(--t-accent);
                border: 1px solid rgba(0, 191, 143, 0.3);
                background: rgba(0, 191, 143, 0.05);
                padding: 0.4em 0.8em;
                border-radius: 99em;
                font-weight: 700;
              }

              .t-title {
                font-size: 2.3em;
                font-weight: 900;
                line-height: 1.15;
                margin-bottom: 0.3em;
                text-transform: uppercase;
                background: linear-gradient(135deg, #fff 0%, #1cd8d2 100%);
                -webkit-background-clip: text;
                background-clip: text;
                -webkit-text-fill-color: transparent;
              }

              .t-subtitle {
                color: var(--t-text-muted);
                font-size: 0.85em;
                margin-bottom: 2.2em;
                text-transform: uppercase;
                letter-spacing: 0.05em;
              }

              .t-details {
                display: grid;
                grid-template-columns: 1fr 1fr;
                gap: 1.2em;
                margin-bottom: 1em;
              }

              .t-detail-item {
                display: flex;
                flex-direction: column;
                gap: 0.2em;
              }

              .t-label {
                font-size: 0.6em;
                text-transform: uppercase;
                letter-spacing: 0.1em;
                color: var(--t-text-muted);
              }

              .t-value {
                font-size: 1.05em;
                font-weight: 700;
                color: var(--t-text-main);
              }

              .t-perforation {
                display: flex;
                justify-content: space-between;
                height: 1em;
                align-items: center;
                position: relative;
                z-index: 2;
              }

              .t-perf-line {
                flex-grow: 1;
                height: 0;
                border-top: 2px dashed rgba(255, 255, 255, 0.15);
                margin: 0 1.5em;
              }

              .t-stub {
                padding: 2em;
                background: linear-gradient(
                  135deg,
                  #030304 0%,
                  #1a1a20 40%,
                  #060608 75%,
                  #030304 100%
                );
                border-bottom-left-radius: 1em;
                border-bottom-right-radius: 1em;
                display: flex;
                justify-content: space-between;
                align-items: center;
                position: relative;
                border-left: 1px solid rgba(255, 255, 255, 0.09);
                border-right: 1px solid rgba(255, 255, 255, 0.09);
                border-bottom: 1px solid rgba(255, 255, 255, 0.09);

                -webkit-mask-image: 
                  radial-gradient(circle at top left, transparent 1em, #fff 1.05em),
                  radial-gradient(circle at top right, transparent 1em, #fff 1.05em);
                -webkit-mask-size: 51% 100%;
                -webkit-mask-position: top left, top right;
                -webkit-mask-repeat: no-repeat;

                mask-image: 
                  radial-gradient(circle at top left, transparent 1em, #fff 1.05em),
                  radial-gradient(circle at top right, transparent 1em, #fff 1.05em);
                mask-size: 51% 100%;
                mask-position: top left, top right;
                mask-repeat: no-repeat;
              }

              .t-barcode-container {
                display: flex;
                flex-direction: column;
                gap: 0.5em;
              }

              .t-barcode {
                width: 10em;
                height: 3em;
                background: repeating-linear-gradient(
                  90deg,
                  rgba(255, 255, 255, 0.9) 0,
                  rgba(255, 255, 255, 0.9) 2px,
                  transparent 2px,
                  transparent 4px,
                  rgba(255, 255, 255, 0.9) 4px,
                  rgba(255, 255, 255, 0.9) 5px,
                  transparent 5px,
                  transparent 8px,
                  rgba(255, 255, 255, 0.9) 8px,
                  rgba(255, 255, 255, 0.9) 12px,
                  transparent 12px,
                  transparent 15px,
                  rgba(255, 255, 255, 0.9) 15px,
                  rgba(255, 255, 255, 0.9) 16px,
                  transparent 16px,
                  transparent 18px
                );
                opacity: 0.75;
              }

              .t-barcode-id {
                font-family: monospace;
                font-size: 0.7em;
                color: var(--t-text-muted);
                letter-spacing: 0.15em;
              }

              .t-admit {
                text-align: right;
              }

              .t-admit-text {
                font-size: 0.7em;
                text-transform: uppercase;
                letter-spacing: 0.1em;
                color: var(--t-text-muted);
              }

              .t-admit-num {
                font-size: 2.8em;
                font-weight: 900;
                line-height: 1;
                color: var(--t-accent);
                text-shadow: 0 0 15px var(--t-accent-glow);
              }

              .ticket-wrapper:active .ticket {
                transform: rotateX(15deg) rotateY(-5deg) scale(0.98);
              }

              .ticket-wrapper:active .t-stub {
                transform: translateY(5px) rotateZ(2deg);
                opacity: 0.8;
                transition:
                  transform 0.2s ease,
                  opacity 0.2s ease;
              }
            `}</style>

            {/* Ticket Card Component */}
            <div className="ticket-canvas">
              <div className="ticket-wrapper">
                <div className="ticket">
                  <div className="t-main">
                    <div className="t-content">
                      <div className="t-header">
                        <div className="t-logo">
                          <svg viewBox="0 0 24 24">
                            <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                          NITIN // DEV
                        </div>
                        <div className="t-type">Contact Pass</div>
                      </div>
                      <div className="t-title">Nitin<br />Dev</div>
                      <div className="t-subtitle">Full Stack Developer</div>
                      <div className="t-details">
                        <div className="t-detail-item">
                          <span className="t-label">Name</span>
                          <span className="t-value">Nitin</span>
                        </div>
                        <div className="t-detail-item">
                          <span className="t-label">Location</span>
                          <span className="t-value">Odisha, India</span>
                        </div>
                        <div className="t-detail-item">
                          <span className="t-label">Email</span>
                          <span className="t-value">
                            <a href="chintu2412005@gmail.com" className="hover:text-teal-400 transition-colors">chintu2412005@gmail.com</a>
                          </span>
                        </div>
                        <div className="t-detail-item">
                          <span className="t-label">Status</span>
                          <span className="t-value text-teal-400">Available</span>
                        </div>
                      </div>
                    </div>
                    <div className="t-perforation" style={{ position: 'absolute', bottom: 0, left: 0, width: '100%', transform: 'translateY(50%)' }}>
                      <div className="t-perf-line" />
                    </div>
                  </div>
                  <div className="t-stub">
                    <div className="t-barcode-container">
                      <div className="t-barcode" />
                      <div className="t-barcode-id">NITIN-24-22X12-DEV</div>
                    </div>
                    <div className="t-admit">
                      <div className="t-admit-text">Code</div>
                      <div className="t-admit-num">24</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right — Contact Form */}
          <div className="glitch-form-wrapper">
            <style>{`
              .glitch-form-wrapper {
                --bg-color: #070707;
                --primary-color: #00bf8f;
                --secondary-color: #1cd8d2;
                --text-color: #f8fafc;
                --font-family: "Fira Code", Consolas, "Courier New", Courier, monospace;
                --glitch-anim-duration: 0.5s;
                
                display: flex;
                justify-content: flex-end;
                align-items: center;
                font-family: var(--font-family);
                width: 100%;

                .glitch-card {
                  background-color: var(--bg-color);
                  width: 100%;
                  max-width: 28em;
                  border: 1px solid rgba(0, 191, 143, 0.2);
                  box-shadow:
                    0 20px 40px rgba(0, 0, 0, 0.6),
                    0 0 20px rgba(0, 191, 143, 0.08),
                    inset 0 0 10px rgba(0, 0, 0, 0.5);
                  overflow: hidden;
                  border-radius: 1em;
                  backdrop-filter: blur(16px);
                }

                .card-header {
                  display: flex;
                  justify-content: space-between;
                  align-items: center;
                  background-color: rgba(0, 0, 0, 0.3);
                  padding: 0.8em 1.2em;
                  border-bottom: 1px solid rgba(0, 191, 143, 0.2);
                }

                .card-title {
                  color: var(--primary-color);
                  font-size: 0.8rem;
                  font-weight: 700;
                  text-transform: uppercase;
                  letter-spacing: 0.15em;
                  display: flex;
                  align-items: center;
                  gap: 0.5em;

                  svg {
                    width: 1.2em;
                    height: 1.2em;
                    stroke: var(--primary-color);
                  }
                }

                .card-dots {
                  display: flex;
                  align-items: center;

                  span {
                    display: inline-block;
                    width: 8px;
                    height: 8px;
                    border-radius: 50%;
                    margin-left: 5px;
                    opacity: 0.85;
                    transition: opacity 0.2s ease;

                    &:hover {
                      opacity: 1;
                    }

                    &:nth-child(1) {
                      background-color: #ff5f56;
                      box-shadow: 0 0 6px rgba(255, 95, 86, 0.4);
                    }

                    &:nth-child(2) {
                      background-color: #ffbd2e;
                      box-shadow: 0 0 6px rgba(255, 189, 46, 0.4);
                    }

                    &:nth-child(3) {
                      background-color: #27c93f;
                      box-shadow: 0 0 6px rgba(39, 201, 63, 0.4);
                    }
                  }
                }

                .card-body {
                  padding: 1.5em;
                }

                /* --- Form Elements --- */
                .form-row {
                  display: flex;
                  gap: 1.5em;
                  width: 100%;
                }

                .form-group {
                  position: relative;
                  margin-bottom: 1.25em;

                  &.half-width {
                    flex: 1;
                  }

                  &.select-group {
                    position: relative;

                    &::after {
                      content: "▼";
                      font-size: 0.6rem;
                      color: var(--primary-color);
                      position: absolute;
                      right: 0.5em;
                      bottom: 0.9em;
                      pointer-events: none;
                      opacity: 0.6;
                      transition: opacity 0.3s;
                    }

                    &:hover::after {
                      opacity: 1;
                    }
                  }
                }

                .form-label {
                  position: absolute;
                  top: 0.75em;
                  left: 0;
                  font-size: 1rem;
                  color: var(--primary-color);
                  opacity: 0.65;
                  text-transform: uppercase;
                  letter-spacing: 0.15em;
                  pointer-events: none;
                  transition: all 0.3s ease;
                }

                .form-group input,
                .form-group textarea,
                .form-group select {
                  width: 100%;
                  background: transparent;
                  border: none;
                  border-bottom: 2px solid rgba(0, 191, 143, 0.2);
                  padding: 0.75em 0;
                  font-size: 1rem;
                  color: var(--text-color);
                  font-family: inherit;
                  outline: none;
                  transition: border-color 0.3s ease;
                }

                .form-group select {
                  appearance: none;
                  -webkit-appearance: none;
                  -moz-appearance: none;
                  cursor: pointer;

                  option {
                    background-color: #070707;
                    color: var(--text-color);
                  }
                }

                .form-group textarea {
                  resize: none;
                }

                .form-group input:focus,
                .form-group textarea:focus,
                .form-group select:focus {
                  border-color: var(--primary-color);
                }

                .form-group input:focus + .form-label,
                .form-group input:not(:placeholder-shown) + .form-label,
                .form-group textarea:focus + .form-label,
                .form-group textarea:not(:placeholder-shown) + .form-label,
                .form-group select:focus + .form-label,
                .form-group select + .form-label {
                  top: -1.2em;
                  font-size: 0.8rem;
                  opacity: 1;
                }

                .form-group input:focus + .form-label::before,
                .form-group input:focus + .form-label::after,
                .form-group textarea:focus + .form-label::before,
                .form-group textarea:focus + .form-label::after,
                .form-group select:focus + .form-label::before,
                .form-group select:focus + .form-label::after {
                  content: attr(data-text);
                  position: absolute;
                  top: 0;
                  left: 0;
                  width: 100%;
                  height: 100%;
                  background-color: var(--bg-color);
                }

                .form-group input:focus + .form-label::before,
                .form-group textarea:focus + .form-label::before,
                .form-group select:focus + .form-label::before {
                  color: var(--secondary-color);
                  animation: glitch-anim var(--glitch-anim-duration)
                    cubic-bezier(0.25, 0.46, 0.45, 0.94) both;
                }

                .form-group input:focus + .form-label::after,
                .form-group textarea:focus + .form-label::after,
                .form-group select:focus + .form-label::after {
                  color: var(--primary-color);
                  animation: glitch-anim var(--glitch-anim-duration)
                    cubic-bezier(0.25, 0.46, 0.45, 0.94) reverse both;
                }

                @media (max-width: 480px) {
                  .form-row {
                    flex-direction: column;
                    gap: 0;
                  }
                }

                /* --- Button Styling --- */
                .submit-btn {
                  width: 100%;
                  padding: 0.9em;
                  margin-top: 1rem;
                  background-color: transparent;
                  border: 2px solid var(--primary-color);
                  color: var(--primary-color);
                  font-family: inherit;
                  font-size: 1rem;
                  font-weight: 700;
                  text-transform: uppercase;
                  letter-spacing: 0.2em;
                  cursor: pointer;
                  position: relative;
                  transition: all 0.3s;
                  overflow: hidden;

                  &:hover,
                  &:focus {
                    background-color: var(--primary-color);
                    color: var(--bg-color);
                    box-shadow: 0 0 25px var(--primary-color);
                    outline: none;
                  }

                  &:active {
                    transform: scale(0.97);
                  }

                  &:disabled {
                    opacity: 0.6;
                    cursor: not-allowed;
                  }

                  .btn-text {
                    position: relative;
                    z-index: 1;
                    transition: opacity 0.2s ease;
                  }

                  &:hover .btn-text {
                    opacity: 0;
                  }

                  &::before,
                  &::after {
                    content: attr(data-text);
                    position: absolute;
                    top: 0;
                    left: 0;
                    width: 100%;
                    height: 100%;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    opacity: 0;
                    background-color: var(--primary-color);
                    transition: opacity 0.2s ease;
                  }

                  &:hover::before,
                  &:focus::before {
                    opacity: 1;
                    color: var(--secondary-color);
                    animation: glitch-anim var(--glitch-anim-duration)
                      cubic-bezier(0.25, 0.46, 0.45, 0.94) both;
                  }

                  &:hover::after,
                  &:focus::after {
                    opacity: 1;
                    color: var(--bg-color);
                    animation: glitch-anim var(--glitch-anim-duration)
                      cubic-bezier(0.25, 0.46, 0.45, 0.94) reverse both;
                  }
                }
              }

              @keyframes glitch-anim {
                0% {
                  transform: translate(0);
                  clip-path: inset(0 0 0 0);
                }
                20% {
                  transform: translate(-5px, 3px);
                  clip-path: inset(50% 0 20% 0);
                }
                40% {
                  transform: translate(3px, -2px);
                  clip-path: inset(20% 0 60% 0);
                }
                60% {
                  transform: translate(-4px, 2px);
                  clip-path: inset(80% 0 5% 0);
                }
                80% {
                  transform: translate(4px, -3px);
                  clip-path: inset(30% 0 45% 0);
                }
                100% {
                  transform: translate(0);
                  clip-path: inset(0 0 0 0);
                }
              }

              @media (prefers-reduced-motion: reduce) {
                .glitch-form-wrapper {
                  .form-group input:focus + .form-label::before,
                  .glitch-form-wrapper .form-group input:focus + .form-label::after,
                  .glitch-form-wrapper .form-group textarea:focus + .form-label::before,
                  .glitch-form-wrapper .form-group textarea:focus + .form-label::after,
                  .glitch-form-wrapper .submit-btn:hover::before,
                  .glitch-form-wrapper .submit-btn:focus::before,
                  .glitch-form-wrapper .submit-btn:hover::after,
                  .glitch-form-wrapper .submit-btn:focus::after {
                    animation: none;
                    opacity: 0;
                  }

                  .glitch-form-wrapper .submit-btn:hover .btn-text {
                    opacity: 1;
                  }
                }
              }
            `} </style>
            
            <form onSubmit={handleSubmit} className="glitch-card">
              <div className="card-header">
                <div className="card-title">
                  <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" fill="none" strokeLinecap="round" strokeLinejoin="round">
                    <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                    <path d="M14 3v4a1 1 0 0 0 1 1h4" />
                    <path d="M17 21h-10a2 2 0 0 1 -2 -2v-14a2 2 0 0 1 2 -2h7l5 5v11a2 2 0 0 1 -2 2z" />
                    <path d="M12 11.5a3 3 0 0 0 -3 2.824v1.176a3 3 0 0 0 6 0v-1.176a3 3 0 0 0 -3 -2.824z" />
                  </svg>
                  <span>SECURE_DATA_TRANSMISSION</span>
                </div>
                <div className="card-dots"><span /><span /><span /></div>
              </div>
              <div className="card-body">
                {/* Split Name */}
                <div className="form-row">
                  <div className="form-group half-width">
                    <input
                      type="text"
                      id="firstName"
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleChange}
                      required
                      placeholder=" "
                    />
                    <label htmlFor="firstName" className="form-label" data-text="FIRST_NAME">FIRST_NAME</label>
                  </div>
                  <div className="form-group half-width">
                    <input
                      type="text"
                      id="lastName"
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleChange}
                      required
                      placeholder=" "
                    />
                    <label htmlFor="lastName" className="form-label" data-text="LAST_NAME">LAST_NAME</label>
                  </div>
                </div>
                
                {/* Email */}
                <div className="form-group">
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder=" "
                  />
                  <label htmlFor="email" className="form-label" data-text="EMAIL_ADDRESS">EMAIL_ADDRESS</label>
                </div>

                {/* Related To */}
                <div className="form-group select-group">
                  <select
                    id="relatedTo"
                    name="relatedTo"
                    value={formData.relatedTo}
                    onChange={handleChange}
                    required
                  >
                    <option value="General Inquiry">General Inquiry</option>
                    <option value="Freelance Project">Freelance Project</option>
                    <option value="Job Opportunity">Job Opportunity</option>
                    <option value="Collaboration">Collaboration</option>
                  </select>
                  <label htmlFor="relatedTo" className="form-label" data-text="RELATED_TO">RELATED_TO</label>
                </div>

                {/* Message */}
                <div className="form-group">
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={3}
                    placeholder=" "
                  />
                  <label htmlFor="message" className="form-label" data-text="TRANSMISSION_CONTENT">TRANSMISSION_CONTENT</label>
                </div>

                {/* Submit button */}
                <button
                  data-text={sending ? "TRANSMITTING..." : sent ? "TRANSMISSION_COMPLETE" : "INITIATE_CONNECTION"}
                  type="submit"
                  className="submit-btn"
                  disabled={sending || sent}
                >
                  <span className="btn-text">
                    {sending ? "TRANSMITTING..." : sent ? "TRANSMISSION_COMPLETE" : "INITIATE_CONNECTION"}
                  </span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact