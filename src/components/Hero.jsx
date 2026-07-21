import React, { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Reveal from './Reveal.jsx'

const slides = [
  {
    src: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=900&q=80',
    alt: 'A woman with radiant skin, smiling with her eyes closed, a plumeria flower in her hair',
  },
  {
    src: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=900&q=80',
    alt: 'A woman relaxing during a spa body treatment',
  },
  {
    src: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=900&q=80',
    alt: 'A woman receiving a calming facial treatment',
  },
]

function MonsteraLeaf({ className }) {
  return (
    <svg viewBox="0 0 200 220" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M100 10c40 0 70 45 70 95 0 55-35 105-70 105S30 160 30 105C30 55 60 10 100 10Z" fill="#DCE7E1" />
      <path d="M100 20v185" stroke="#B9CCC2" strokeWidth="2" opacity="0.6" />
      <path d="M100 55c-18 5-30 20-34 38M100 55c18 5 30 20 34 38" stroke="#B9CCC2" strokeWidth="2" opacity="0.6" fill="none" />
      <path d="M100 100c-22 4-38 20-44 42M100 100c22 4 38 20 44 42" stroke="#B9CCC2" strokeWidth="2" opacity="0.6" fill="none" />
      <path d="M100 145c-20 3-34 16-40 34M100 145c20 3 34 16 40 34" stroke="#B9CCC2" strokeWidth="2" opacity="0.6" fill="none" />
      <ellipse cx="72" cy="90" rx="7" ry="11" fill="#FBF7F2" />
      <ellipse cx="128" cy="90" rx="7" ry="11" fill="#FBF7F2" />
      <ellipse cx="64" cy="135" rx="6" ry="10" fill="#FBF7F2" />
      <ellipse cx="136" cy="135" rx="6" ry="10" fill="#FBF7F2" />
    </svg>
  )
}

function PalmFrond({ className }) {
  return (
    <svg viewBox="0 0 260 160" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M10 150C60 90 140 40 250 20" stroke="#C7D9CF" strokeWidth="3" strokeLinecap="round" />
      {[...Array(9)].map((_, i) => {
        const t = i / 8
        const x1 = 10 + t * 240
        const y1 = 150 - t * 130
        const x2 = x1 + 34 * (1 - t * 0.4)
        const y2 = y1 - 26 - t * 10
        return <path key={i} d={`M${x1} ${y1} Q${x1 + 14} ${y1 - 20} ${x2} ${y2}`} stroke="#DCE7E1" strokeWidth="8" strokeLinecap="round" />
      })}
    </svg>
  )
}

function CircularCarousel() {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const t = setInterval(() => setIndex((i) => (i + 1) % slides.length), 4500)
    return () => clearInterval(t)
  }, [])

  return (
    <div className="relative w-72 h-72 md:w-[26rem] md:h-[26rem] rounded-full overflow-hidden shadow-soft ring-8 ring-white">
      <AnimatePresence initial={false}>
        <motion.img
          key={slides[index].src}
          src={slides[index].src}
          alt={slides[index].alt}
          initial={{ opacity: 0, scale: 1 }}
          animate={{ opacity: 1, scale: 1.12 }}
          exit={{ opacity: 0 }}
          transition={{
            opacity: { duration: 1.2, ease: [0.16, 1, 0.3, 1] },
            scale: { duration: 4.5, ease: 'linear' },
          }}
          className="absolute inset-0 w-full h-full object-cover"
        />
      </AnimatePresence>

      {/* Slide indicators */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-1.5 z-10">
        {slides.map((_, i) => (
          <button
            key={i}
            aria-label={`Show slide ${i + 1}`}
            onClick={() => setIndex(i)}
            className={`h-1.5 rounded-full transition-all duration-500 ease-premium ${
              i === index ? 'w-5 bg-white' : 'w-1.5 bg-white/50'
            }`}
          />
        ))}
      </div>
    </div>
  )
}

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden pt-28 md:pt-0">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 items-center gap-12 px-6 md:px-10 min-h-[92vh]">
        {/* Left: editorial copy */}
        <Reveal className="relative z-10 max-w-xl">
          <span className="uppercase text-xs md:text-sm tracking-widest2 text-terracotta-dark">
            Lunéva Spa &middot; Est. Sanctuary
          </span>

          <h1 className="font-serif text-charcoal mt-5 text-[2.75rem] leading-[1.08] md:text-[4.25rem] md:leading-[1.05] italic">
            Renew. Refresh.
            <br />
            Rebalance.
          </h1>

          <p className="mt-6 uppercase tracking-widest2 text-sm md:text-base text-charcoal/70">
            A Sanctuary for Mind, Body &amp; Soul
          </p>

          <p className="mt-5 text-charcoal/60 leading-relaxed text-base md:text-lg">
            Step away from the noise of everyday life. At Lunéva, every ritual is
            crafted with rare botanicals, warm hands, and unhurried time — so
            you leave lighter than you arrived.
          </p>

          <div className="mt-9 flex items-center gap-6">
            <a
              href="#contact"
              className="inline-flex items-center rounded-pill bg-terracotta px-8 py-4 text-white text-sm md:text-base tracking-wide shadow-soft hover:bg-terracotta-dark transition-colors duration-500 ease-premium"
            >
              Book Your Escape
            </a>
            <a href="#services" className="text-sm md:text-base text-charcoal/70 border-b border-charcoal/30 hover:text-terracotta hover:border-terracotta transition-colors duration-500 ease-premium">
              Explore Services
            </a>
          </div>
        </Reveal>

        {/* Right: circular carousel over leaf illustrations */}
        <Reveal delay={0.15} className="relative h-[420px] md:h-[640px] flex items-center justify-center">
          <PalmFrond className="absolute -top-4 -right-6 w-64 md:w-96 opacity-90 rotate-[10deg]" />
          <MonsteraLeaf className="absolute bottom-0 -left-8 w-44 md:w-64 rotate-[-12deg] opacity-95" />
          <MonsteraLeaf className="absolute top-6 right-2 w-32 md:w-48 rotate-[18deg] opacity-80" />

          <CircularCarousel />

          <div className="absolute -bottom-2 left-6 md:left-10 bg-white/90 backdrop-blur rounded-card shadow-card px-5 py-4 max-w-[210px]">
            <p className="font-serif italic text-lg text-charcoal">"A true escape for the senses."</p>
            <p className="mt-1 text-xs uppercase tracking-widest2 text-charcoal/50">Wellness &amp; Living Journal</p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
