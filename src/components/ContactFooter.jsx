import React, { useState } from 'react'
import { motion } from 'framer-motion'
import Reveal from './Reveal.jsx'

const EASE = [0.16, 1, 0.3, 1]

function IconSend() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="w-4 h-4">
      <path d="M4 12l16-7-6 16-2.5-6.5L4 12Z" strokeLinejoin="round" strokeLinecap="round" />
    </svg>
  )
}

/** Slow-drifting blurred color blob used as ambient background motion. */
function AmbientBlob({ className, colorClass, size = 320, duration = 20, delay = 0 }) {
  return (
    <motion.div
      aria-hidden="true"
      className={`absolute rounded-full blur-3xl opacity-60 ${colorClass} ${className}`}
      style={{ width: size, height: size }}
      animate={{
        x: [0, 40, -25, 0],
        y: [0, -35, 20, 0],
        scale: [1, 1.08, 0.96, 1],
      }}
      transition={{ duration, delay, repeat: Infinity, ease: 'easeInOut' }}
    />
  )
}

function FloatingField({ id, type = 'text', label, value, onChange, as = 'input' }) {
  const Comp = as
  return (
    <div className="relative">
      <Comp
        id={id}
        type={as === 'input' ? type : undefined}
        rows={as === 'textarea' ? 3 : undefined}
        required
        placeholder=" "
        value={value}
        onChange={onChange}
        className="peer w-full rounded-xl border border-[#2F3635]/15 bg-white/70 px-4 pt-6 pb-2 text-sm md:text-base text-[#2F3635] placeholder-transparent focus:outline-none focus:border-[#C28A79] focus:bg-white transition-colors duration-500 ease-premium resize-none"
      />
      <label
        htmlFor={id}
        className="absolute left-4 top-4 text-[#2F3635]/40 text-sm transition-all duration-300 ease-premium
          peer-focus:top-2 peer-focus:text-xs peer-focus:text-[#C28A79]
          peer-[:not(:placeholder-shown)]:top-2 peer-[:not(:placeholder-shown)]:text-xs"
      >
        {label}
      </label>
    </div>
  )
}

export default function ContactFooter() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [sent, setSent] = useState(false)

  function handleSubmit(e) {
    e.preventDefault()
    setSent(true)
  }

  return (
    <>
      <section id="contact" className="relative overflow-hidden py-24 md:py-32">
        {/* Ambient background motion, in-palette */}
        <AmbientBlob className="-top-20 -left-24" colorClass="bg-[#DCE7E1]" size={380} duration={22} />
        <AmbientBlob className="bottom-0 -right-16" colorClass="bg-[#FDEEE5]" size={320} duration={18} delay={2} />
        <AmbientBlob className="top-1/3 left-1/2 -translate-x-1/2 hidden lg:block" colorClass="bg-[#C28A79]/10" size={260} duration={26} delay={4} />

        <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-10">
          <Reveal className="text-center max-w-2xl mx-auto mb-16">
            <span className="uppercase text-xs md:text-sm tracking-widest2 text-[#C28A79]">
              Get In Touch
            </span>
            <h2 className="font-serif italic text-[#2F3635] text-4xl md:text-5xl mt-4">
              Let&rsquo;s Start Your Ritual
            </h2>
            <p className="mt-5 text-[#2F3635]/60 leading-relaxed">
              Questions, custom packages, or a first booking — we&rsquo;d love to hear from you.
            </p>
          </Reveal>

          {/* Combined card grid with a matching soft light peach style background */}
          <div className="grid lg:grid-cols-[0.9fr_1.1fr] gap-0 items-stretch rounded-3xl overflow-hidden bg-[#FDEEE5]/40 border border-[#FDEEE5] shadow-sm">
            
            {/* Left Column: Sharp Clean Rounded-Square Image (No text overlaps) */}
            <Reveal className="relative w-full h-full min-h-[350px] lg:min-h-auto">
              <img
                src="https://img.salonnear.in/Beauty-Parlours.png"
                alt="Spa stones and a lit candle arranged for a treatment"
                className="w-full h-full object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-[#C28A79]/5 mix-blend-multiply" />
            </Reveal>

            {/* Right Column: Form container with premium layout */}
            <Reveal delay={0.1} className="relative p-8 md:p-12 flex flex-col justify-center bg-white/40 backdrop-blur-md">
              <div className="flex items-center gap-2 mb-2">
                <span className="relative flex h-2 w-2">
                  <motion.span
                    className="absolute inline-flex h-full w-full rounded-full bg-[#C28A79]"
                    animate={{ scale: [1, 2.2], opacity: [0.6, 0] }}
                    transition={{ duration: 1.8, repeat: Infinity, ease: 'easeOut' }}
                  />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#C28A79]" />
                </span>
                <p className="text-[11px] uppercase tracking-widest2 text-[#2F3635]/50 font-medium">
                  Usually replies within a few hours
                </p>
              </div>

              <h3 className="font-serif text-2xl md:text-3xl text-[#2F3635] mb-6">Send a Message</h3>

              {sent ? (
                <motion.p
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, ease: EASE }}
                  className="text-[#2F3635]/70 text-sm md:text-base"
                >
                  Thank you — we&rsquo;ll be in touch shortly to help plan your visit.
                </motion.p>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                  <FloatingField
                    id="name"
                    label="Your name"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                  />
                  <FloatingField
                    id="email"
                    type="email"
                    label="Your email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                  />
                  <FloatingField
                    id="message"
                    as="textarea"
                    label="How can we help?"
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                  />

                  <motion.button
                    type="submit"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    transition={{ duration: 0.3, ease: EASE }}
                    className="group self-start mt-2 inline-flex items-center gap-2 rounded-full bg-[#C28A79] px-8 py-3.5 text-white text-sm font-medium tracking-wide hover:bg-[#b07868] transition-colors duration-500 ease-premium shadow-sm"
                  >
                    Contact
                    <span className="transition-transform duration-500 ease-premium group-hover:translate-x-1">
                      <IconSend />
                    </span>
                  </motion.button>
                </form>
              )}
            </Reveal>
          </div>
        </div>
      </section>

      <footer className="border-t border-[#2F3635]/10 bg-white/20">
        <div className="max-w-7xl mx-auto px-6 md:px-10 py-10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="font-serif text-xl text-[#2F3635]">
            Lunéva <span className="text-[#C28A79]">Spa</span>
          </p>
          <div className="flex gap-6 text-sm text-[#2F3635]/60">
            <a href="#" className="hover:text-[#C28A79] transition-colors duration-500 ease-premium">Instagram</a>
            <a href="#" className="hover:text-[#C28A79] transition-colors duration-500 ease-premium">Pinterest</a>
          </div>
          <p className="text-xs text-[#2F3635]/40">
            &copy; {new Date().getFullYear()} Lunéva Spa. All rights reserved.
          </p>
        </div>
      </footer>
    </>
  )
}