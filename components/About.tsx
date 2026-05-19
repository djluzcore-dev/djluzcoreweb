'use client'

import { TRANSLATIONS } from '@/lib/constants'

const About = () => {
  const t = TRANSLATIONS.ca

  return (
    <section className="py-20 px-4 relative overflow-hidden">
      <div className="max-w-4xl mx-auto">
        {/* Background glow */}
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-neon-violet rounded-full mix-blend-screen filter blur-3xl opacity-20"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-neon-blue rounded-full mix-blend-screen filter blur-3xl opacity-20"></div>

        <div className="relative z-10 text-center">
          <h2 className="text-4xl md:text-5xl font-black mb-8 neon-glow">
            {t.sobre}
          </h2>
          <p className="text-xl md:text-2xl text-gray-300 leading-relaxed mb-8 max-w-2xl mx-auto">
            {t.about_text}
          </p>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
            {[
              { number: '500+', label: 'Festes' },
              { number: '10K+', label: 'Assistents' },
              { number: '15+', label: 'Anys' },
            ].map((stat, i) => (
              <div
                key={i}
                className="p-6 rounded-lg border border-neon-blue bg-gradient-to-br from-slate-900 to-slate-800 neon-glow-blue"
              >
                <div className="text-4xl font-black text-neon-blue mb-2">{stat.number}</div>
                <div className="text-gray-400">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
