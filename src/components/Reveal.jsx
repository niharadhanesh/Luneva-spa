import React from 'react'
import { motion } from 'framer-motion'

/**
 * Fade-in-up reveal on scroll. Wrap any block; pass `delay` to stagger
 * siblings. Uses a premium cubic-bezier ease and respects reduced motion
 * via framer-motion's built-in `transition` (duration collapses to ~0
 * automatically when prefers-reduced-motion is set, handled globally in CSS).
 */
export default function Reveal({ children, delay = 0, y = 28, className = '', as = 'div' }) {
  const Comp = motion[as] || motion.div
  return (
    <Comp
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      {children}
    </Comp>
  )
}

/** Wraps children and staggers their entrance. Children should NOT also be Reveal. */
export function RevealGroup({ children, stagger = 0.12, className = '' }) {
  return (
    <motion.div
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.15 }}
      transition={{ staggerChildren: stagger }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

export const revealItem = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } },
}
