import React, { useState } from 'react'

const links = ['Home', 'Services', 'About', 'Products', 'Contact']

function LeafEmblem({ className }) {
  return (
    <svg viewBox="0 0 32 32" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M16 4c7 2 11 8 11 15 0 .7-.4 1.3-1 1.6-6.6 3.6-13.4 3.6-20 0-.6-.3-1-.9-1-1.6C5 12 9 6 16 4Z"
        fill="#C28A79"
        opacity="0.16"
      />
      <path d="M16 5C10 8 6 13.5 6 19.5c6 3.2 14 3.2 20 0C26 13.5 22 8 16 5Z" stroke="#C28A79" strokeWidth="1.3" strokeLinejoin="round" />
      <path d="M16 6.5v18" stroke="#C28A79" strokeWidth="1.1" strokeLinecap="round" />
    </svg>
  )
}

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="absolute top-0 left-0 right-0 z-40">
      <nav className="max-w-7xl mx-auto flex items-center justify-between px-6 md:px-10 py-6 bg-transparent">
        <a href="#home" className="flex items-center gap-2 font-serif text-2xl md:text-3xl tracking-wide text-charcoal">
          <LeafEmblem className="w-6 h-6 md:w-7 md:h-7" />
          Lunéva <span className="text-terracotta">Spa</span>
        </a>

        <ul className="hidden md:flex items-center gap-9 text-sm tracking-widest2 uppercase text-charcoal/80">
          {links.map((link) => (
            <li key={link}>
              <a
                href={`#${link.toLowerCase()}`}
                className="relative hover:text-terracotta transition-colors duration-500 ease-premium after:content-[''] after:absolute after:-bottom-1 after:left-0 after:h-px after:w-0 after:bg-terracotta after:transition-all after:duration-500 after:ease-premium hover:after:w-full"
              >
                {link}
              </a>
            </li>
          ))}
        </ul>

        <a
          href="#contact"
          className="hidden md:inline-flex items-center rounded-pill bg-terracotta px-6 py-3 text-sm text-white tracking-wide hover:bg-terracotta-dark transition-colors duration-500 ease-premium shadow-card"
        >
          Book Now
        </a>

        <button
          aria-label="Toggle menu"
          aria-expanded={open}
          className="md:hidden text-charcoal"
          onClick={() => setOpen(!open)}
        >
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            {open ? (
              <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
            ) : (
              <path d="M3 6h18M3 12h18M3 18h18" strokeLinecap="round" />
            )}
          </svg>
        </button>
      </nav>

      {open && (
        <div className="md:hidden bg-cream/95 backdrop-blur px-6 pb-6">
          <ul className="flex flex-col gap-4 text-charcoal/80 uppercase text-sm tracking-widest2">
            {links.map((link) => (
              <li key={link}>
                <a href={`#${link.toLowerCase()}`} onClick={() => setOpen(false)}>
                  {link}
                </a>
              </li>
            ))}
          </ul>
          <a
            href="#contact"
            className="mt-4 inline-flex items-center rounded-pill bg-terracotta px-6 py-3 text-sm text-white tracking-wide"
            onClick={() => setOpen(false)}
          >
            Book Now
          </a>
        </div>
      )}
    </header>
  )
}
