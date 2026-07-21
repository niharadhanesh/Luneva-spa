import React from 'react'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import Services from './components/Services.jsx'
import BrandBanner from './components/BrandBanner.jsx'
import AboutGallery from './components/AboutGallery.jsx'
import ContactFooter from './components/ContactFooter.jsx'

export default function App() {
  return (
    <div className="min-h-screen bg-cream text-charcoal">
      <Navbar />
      <Hero />
      <Services />
      <BrandBanner />
      <AboutGallery />
      <ContactFooter />
    </div>
  )
}
