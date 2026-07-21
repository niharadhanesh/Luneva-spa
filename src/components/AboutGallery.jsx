import React from 'react'
import Reveal from './Reveal.jsx'

const aboutImages = [
  {
    src: 'https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?auto=format&fit=crop&w=700&q=80',
    alt: 'Spa staff member in uniform preparing a treatment room',
    span: 'row-span-2',
  },
  {
    src: 'https://images.unsplash.com/photo-1600334129128-685c5582fd35?auto=format&fit=crop&w=500&q=80',
    alt: 'A peaceful, softly lit treatment room',
  },
  {
    src: 'https://images.unsplash.com/photo-1519823551278-64ac92734fb1?auto=format&fit=crop&w=500&q=80',
    alt: 'Therapist arranging hot stones for a treatment',
  },
]

const galleryImages = [
  { src: 'https://images.unsplash.com/photo-1620733723572-11c53f73a416?auto=format&fit=crop&w=600&q=80', alt: 'A luxurious bathtub arrangement with petals', tall: true },
  { src: 'https://images.unsplash.com/photo-1600334129128-685c5582fd35?auto=format&fit=crop&w=600&q=80', alt: 'A live massage therapy session' },
  { src: 'https://images.unsplash.com/photo-1519823551278-64ac92734fb1?auto=format&fit=crop&w=600&q=80', alt: 'A calm, well-appointed treatment room', tall: true },
  { src: 'https://images.unsplash.com/photo-1602523961358-f9f03dd557db?auto=format&fit=crop&w=600&q=80', alt: 'Essential oils and lit candles' },

]

function GalleryItem({ img }) {
  return (
    <div
      className={`group relative break-inside-avoid mb-4 rounded-card overflow-hidden shadow-card ${
        img.tall ? 'aspect-[3/4]' : 'aspect-[4/3]'
      }`}
    >
      <img
        src={img.src}
        alt={img.alt}
        loading="lazy"
        className="w-full h-full object-cover transition-transform duration-500 ease-premium group-hover:scale-110"
      />
      <div className="absolute inset-0 bg-charcoal/0 group-hover:bg-charcoal/25 transition-colors duration-500 ease-premium" />
    </div>
  )
}

export default function AboutGallery() {
  return (
    <section id="about" className="max-w-7xl mx-auto px-6 md:px-10 py-24 md:py-32">
      <div className="grid lg:grid-cols-2 gap-16">
        {/* Left: About Us */}
        <div>
          <Reveal>
            <span className="uppercase text-xs md:text-sm tracking-widest2 text-terracotta-dark">
              Our Story
            </span>
            <h2 className="font-serif italic text-charcoal text-4xl md:text-5xl mt-4 mb-8">
              About Us
            </h2>
          </Reveal>

          <Reveal delay={0.1} className="grid grid-cols-2 grid-rows-2 gap-4 h-80 md:h-96 mb-8">
            {aboutImages.map((img) => (
              <div key={img.src} className={`rounded-card overflow-hidden ${img.span || ''}`}>
                <img src={img.src} alt={img.alt} loading="lazy" className="w-full h-full object-cover" />
              </div>
            ))}
          </Reveal>

          <Reveal delay={0.2} className="bg-white rounded-card shadow-card p-7 md:p-9">
            <p className="uppercase text-xs tracking-widest2 text-terracotta-dark font-semibold mb-3">
              Who We Are
            </p>
            <p className="text-charcoal/65 leading-relaxed text-sm md:text-base">
              Lunéva was founded on a simple belief: that clean, considered beauty rituals
              have the power to restore more than skin. Our therapists are trained in
              time-honored techniques and paired only with ethically sourced, natural
              ingredients — so every visit feels as good for the conscience as it does
              for the body.
            </p>
          </Reveal>
        </div>

        {/* Right: Gallery */}
        <div>
          <Reveal>
            <span className="uppercase text-xs md:text-sm tracking-widest2 text-terracotta-dark">
              A Glimpse Inside
            </span>
            <h2 className="font-serif italic text-charcoal text-4xl md:text-5xl mt-4 mb-8">
              Gallery
            </h2>
          </Reveal>

          <Reveal delay={0.1} className="columns-2 gap-4">
            {galleryImages.map((img) => (
              <GalleryItem key={img.src} img={img} />
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  )
}
