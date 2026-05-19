'use client'

import { TRANSLATIONS } from '@/lib/constants'

const Footer = () => {
  const t = TRANSLATIONS.ca

  return (
    <footer className="border-t border-neon-blue/30 bg-slate-900/50 backdrop-blur py-8 px-4">
      <div className="max-w-4xl mx-auto text-center">
        <p className="text-gray-400 font-semibold">{t.footer}</p>
      </div>
    </footer>
  )
}

export default Footer
