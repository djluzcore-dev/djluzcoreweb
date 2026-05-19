'use client'

import { useState } from 'react'
import { FaPlay } from 'react-icons/fa'
import { TRANSLATIONS } from '@/lib/constants'
import BookingModal from './BookingModal'

const Hero = () => {
  const [showBooking, setShowBooking] = useState(false)
  const t = TRANSLATIONS.ca

  return (
    <>
      <section className="relative min-h-screen flex items-center justify-center px-4 py-20 overflow-hidden">
        {/* Animated background elements */}
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-20 left-10 w-72 h-72 bg-neon-blue rounded-full mix-blend-screen filter blur-3xl animate-pulse-neon"></div>
          <div className="absolute top-40 right-10 w-72 h-72 bg-neon-violet rounded-full mix-blend-screen filter blur-3xl animate-pulse-neon" style={{ animationDelay: '1s' }}></div>
          <div className="absolute bottom-20 left-1/2 w-72 h-72 bg-neon-magenta rounded-full mix-blend-screen filter blur-3xl animate-pulse-neon" style={{ animationDelay: '2s' }}></div>
        </div>

        <div className="relative z-10 text-center max-w-4xl mx-auto">
          {/* Audio Waves */}
          <div className="flex justify-center mb-8">
            <div className="audio-waves">
              {[...Array(7)].map((_, i) => (
                <div key={i} className="audio-bar" />
              ))}
            </div>
          </div>

          {/* Logo Placeholder */}
          <div className="mb-8 flex justify-center">
            <div className="w-24 h-24 bg-gradient-to-br from-neon-blue via-neon-violet to-neon-magenta rounded-lg flex items-center justify-center shadow-neon-blue animate-float">
              <span className="text-4xl font-bold text-white">DJ</span>
            </div>
          </div>

          {/* Title */}
          <h1 className="text-5xl md:text-7xl font-black mb-6 neon-glow tracking-tight">
            DjLuzCore
          </h1>

          {/* Slogan */}
          <p className="text-2xl md:text-3xl mb-12 text-neon-blue font-bold tracking-wide">
            {t.eslogan}
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-6 justify-center mb-12">
            <button
              onClick={() => setShowBooking(true)}
              className="btn-primary px-8 py-3 rounded-lg text-lg font-bold flex items-center justify-center gap-2"
            >
              <FaPlay className="w-4 h-4" />
              {t.reserva}
            </button>
            <button
              onClick={() => document.getElementById('contacto')?.scrollIntoView({ behavior: 'smooth' })}
              className="btn-neon px-8 py-3 rounded-lg text-lg font-bold"
            >
              {t.contacta}
            </button>
          </div>

          {/* Scroll indicator */}
          <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
            <svg className="w-6 h-6 text-neon-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </div>
        </div>
      </section>

      {showBooking && <BookingModal onClose={() => setShowBooking(false)} />}
    </>
  )
}

export default Hero
