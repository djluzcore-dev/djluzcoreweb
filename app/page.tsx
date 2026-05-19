'use client'

import Hero from '@/components/Hero'
import About from '@/components/About'
import Calendar from '@/components/Calendar'
import Contact from '@/components/Contact'
import Social from '@/components/Social'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-white relative overflow-x-hidden">
      <Hero />
      <About />
      <Calendar />
      <Contact />
      <Social />
      <Footer />
    </main>
  )
}
