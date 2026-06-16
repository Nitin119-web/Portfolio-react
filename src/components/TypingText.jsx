import React, { useState, useEffect, useMemo, memo } from 'react'
import { motion } from 'framer-motion'

const TypingText = () => {
  const roles = useMemo(() => ['MERN Stack Developer', 'UI/UX Designer', 'AI Enthusiast'], [])
  const [index, setIndex] = useState(0)
  const [subIndex, setSubIndex] = useState(0)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const current = roles[index]
    const timeout = setTimeout(() => {
      if (!deleting && subIndex < current.length) {
        setSubIndex((prev) => prev + 1)
      } else if (deleting && subIndex > 0) {
        setSubIndex((prev) => prev - 1)
      } else if (!deleting && subIndex === current.length) {
        setTimeout(() => setDeleting(true), 1200)
      } else if (deleting && subIndex === 0) {
        setDeleting(false)
        setIndex((prev) => (prev + 1) % roles.length)
      }
    }, deleting ? 45 : 75) // Slightly relaxed speed for smoother text progression

    return () => clearTimeout(timeout)
  }, [index, subIndex, deleting, roles])

  return (
    <motion.div
      className="mb-3 text-base sm:text-lg md:text-xl lg:text-2xl font-semibold text-white tracking-wide min-h-[1.6em]"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1] }}
    >
      <span className="text-white">A Passionate </span>
      <span className="text-emerald-400">{roles[index].substring(0, subIndex)}</span>
      <span
        className="inline-block w-[2px] ml-1 bg-emerald-400 animate-pulse align-middle"
        style={{ height: '1em' }}
      />
    </motion.div>
  )
}

export default memo(TypingText)
