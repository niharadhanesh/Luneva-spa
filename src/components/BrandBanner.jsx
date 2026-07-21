import React, { useRef } from 'react'
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion'

const EASE = [0.16, 1, 0.3, 1]

// A small set of origin directions letters can fly in from — covers all
// sides of the image so the assembled sentence reads as "gathered" rather
// than just faded up.
const ORIGINS = [
  { x: -260, y: -160 },
  { x: 260, y: -180 },
  { x: -300, y: 150 },
  { x: 300, y: 160 },
  { x: 0, y: -240 },
  { x: 0, y: 240 },
  { x: -360, y: 0 },
  { x: 360, y: 0 },
  { x: -180, y: 200 },
  { x: 200, y: -200 },
]

function letterVariant(index, reduceMotion) {
  if (reduceMotion) {
    return {
      hidden: { opacity: 0 },
      visible: { opacity: 1, transition: { duration: 0.4, delay: index * 0.015 } },
    }
  }

  const origin = ORIGINS[index % ORIGINS.length]
  // deterministic jitter so the scatter looks organic, not perfectly repeating
  const jitterX = ((index * 37) % 60) - 30
  const jitterY = ((index * 53) % 60) - 30
  const rotate = ((index * 29) % 70) - 35

  return {
    hidden: {
      opacity: 0,
      x: origin.x + jitterX,
      y: origin.y + jitterY,
      rotate,
      scale: 0.5,
      filter: 'blur(4px)',
    },
    visible: {
      opacity: 1,
      x: 0,
      y: 0,
      rotate: 0,
      scale: 1,
      filter: 'blur(0px)',
      transition: { duration: 0.9, delay: index * 0.035, ease: EASE },
    },
  }
}

function AnimatedLine({ text, startIndex, reduceMotion }) {
  const words = text.split(' ')
  let cursor = startIndex

  return (
    <div className="flex flex-wrap justify-center gap-x-3 md:gap-x-5">
      {words.map((word, wIdx) => (
        <span key={wIdx} className="inline-flex">
          {word.split('').map((char, cIdx) => {
            const i = cursor++
            return (
              <motion.span
                key={cIdx}
                variants={letterVariant(i, reduceMotion)}
                className="inline-block"
                style={{ willChange: 'transform, opacity, filter' }}
              >
                {char}
              </motion.span>
            )
          })}
        </span>
      ))}
    </div>
  )
}

export default function BrandBanner() {
  const ref = useRef(null)
  const reduceMotion = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })
  const y = useTransform(scrollYProgress, [0, 1], reduceMotion ? ['0%', '0%'] : ['-12%', '12%'])

  const line1 = 'Beyond Beauty'
  const line2 = 'We Craft Confidence'

  return (
    <section ref={ref} className="relative h-[60vh] md:h-[70vh] overflow-hidden">
      <motion.div style={{ y }} className="absolute inset-0 -top-[12%] -bottom-[12%]">
        <img
          src="https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=1600&q=80"
          alt=""
          aria-hidden="true"
          className="w-full h-full object-cover"
        />
      </motion.div>

      <div className="absolute inset-0 bg-charcoal/45" />

      <div className="relative z-10 h-full flex items-center justify-center px-6">
        <motion.h2
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.5 }}
          className="font-sans font-semibold uppercase text-white text-3xl sm:text-4xl md:text-6xl tracking-widest2 leading-tight max-w-4xl flex flex-col gap-2 md:gap-3"
        >
          <AnimatedLine text={line1} startIndex={0} reduceMotion={reduceMotion} />
          <AnimatedLine text={line2} startIndex={line1.replace(/ /g, '').length} reduceMotion={reduceMotion} />
        </motion.h2>
      </div>
    </section>
  )
}