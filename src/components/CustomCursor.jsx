import React, { useEffect, memo } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

const CustomCursor = () => {
  const cursorX = useMotionValue(-100)
  const cursorY = useMotionValue(-100)

  // Spring configuration for ultra-smooth trailing movement (no layout layout thrashing)
  const springConfig = { damping: 35, stiffness: 350, mass: 0.3 }
  const cursorXSpring = useSpring(cursorX, springConfig)
  const cursorYSpring = useSpring(cursorY, springConfig)

  useEffect(() => {
    const moveCursor = (e) => {
      // Center the 80px (w-20 h-20) blur circle: clientX - 40, clientY - 40
      cursorX.set(e.clientX - 40)
      cursorY.set(e.clientY - 40)
    }

    window.addEventListener('mousemove', moveCursor, { passive: true })
    return () => {
      window.removeEventListener('mousemove', moveCursor)
    }
  }, [cursorX, cursorY])

  return (
    <motion.div
      className="pointer-events-none fixed top-0 left-0 z-[9999] w-20 h-20 rounded-full bg-gradient-to-r from-green-500 to-pink-300 blur-3xl opacity-75 mix-blend-screen will-change-transform"
      style={{
        x: cursorXSpring,
        y: cursorYSpring,
      }}
    />
  )
}

export default memo(CustomCursor)