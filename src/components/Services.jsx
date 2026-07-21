import React from 'react'
import { motion } from 'framer-motion'
import Reveal, { RevealGroup, revealItem } from './Reveal.jsx'

const services = [
  {
    title: 'Facial Treatments',
    bg: 'bg-peach',
    desc: 'Radiance-restoring rituals tailored to your skin\u2019s unique story and needs.',
    img: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=700&q=80',
    imgHover: 'https://i.pinimg.com/736x/62/54/28/62542868284b6cde30dfa683b56fbd0f.jpg',
  },
  {
    title: 'Manicures',
    bg: 'bg-[#F6E2D4]',
    desc: 'Elegant hand care rituals finished with precise, long-lasting nail artistry.',
    img: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=700&q=80',
    imgHover: 'https://images.unsplash.com/photo-1610992015732-2449b76344bc?auto=format&fit=crop&w=700&q=80',
  },
  {
    title: 'Spa Treatments',
    bg: 'bg-sage',
    desc: 'Deep tension release through warm stone rituals and botanical oils.',
    img: 'https://images.unsplash.com/photo-1600334129128-685c5582fd35?auto=format&fit=crop&w=700&q=80',
    imgHover: 'https://images.unsplash.com/photo-1519823551278-64ac92734fb1?auto=format&fit=crop&w=700&q=80',
  },
]

export default function Services() {
  return (
    <section id="services" className="relative max-w-7xl mx-auto px-6 md:px-10 py-24 md:py-32">
      <Reveal className="text-center max-w-2xl mx-auto mb-6">
        <span className="uppercase text-xs md:text-sm tracking-widest2 text-terracotta-dark">
          What We Offer
        </span>
        <h2 className="font-serif italic text-charcoal text-4xl md:text-5xl mt-4">
          Our Signature Services
        </h2>
        <div className="mx-auto mt-5 h-px w-16 bg-terracotta/60" />
        <p className="mt-5 text-charcoal/60 leading-relaxed">
          Three rituals, one philosophy: slow down, and let the body remember how to rest.
        </p>
      </Reveal>

      <div className="relative">
        {/* Decorative connecting line weaving behind the cards */}
        <svg
          viewBox="0 0 1000 60"
          preserveAspectRatio="none"
          className="hidden lg:block absolute top-1/2 left-0 w-full h-16 -translate-y-1/2 z-0 text-terracotta/25"
        >
          <path
            d="M0 30 C 150 -10, 300 70, 500 30 S 850 -10, 1000 30"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeDasharray="2 8"
            strokeLinecap="round"
          />
        </svg>

        <RevealGroup className="relative z-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-7 md:gap-8">
          {services.map((s) => (
            <motion.article
              key={s.title}
              variants={revealItem}
              whileHover={{ y: -8 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className={`${s.bg} group rounded-card p-6 flex flex-col shadow-card border border-transparent hover:border-terracotta/40 hover:shadow-soft transition-[box-shadow,border-color] duration-500 ease-premium`}
            >
              <div className="relative rounded-2xl overflow-hidden aspect-[4/5] mb-6 bg-white/40">
                <img
                  src={s.img}
                  alt={s.title}
                  className="absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ease-premium group-hover:opacity-0"
                  loading="lazy"
                />
                <img
                  src={s.imgHover}
                  alt=""
                  aria-hidden="true"
                  className="absolute inset-0 w-full h-full object-cover opacity-0 transition-opacity duration-500 ease-premium group-hover:opacity-100"
                  loading="lazy"
                />
              </div>

              <h3 className="font-bold uppercase tracking-widest2 text-sm text-charcoal">
                {s.title}
              </h3>
              <p className="text-charcoal/65 text-sm leading-relaxed mt-3 line-clamp-2">{s.desc}</p>

              <a
                href="#contact"
                className="mt-5 text-sm text-charcoal tracking-wide border-b border-charcoal/40 group-hover:text-terracotta group-hover:border-terracotta transition-colors duration-500 ease-premium self-start"
              >
                Learn more
              </a>
            </motion.article>
          ))}
        </RevealGroup>
      </div>
    </section>
  )
}
