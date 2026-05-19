'use client'

import { FaWhatsapp, FaEnvelope } from 'react-icons/fa'
import { TRANSLATIONS, CONTACT_INFO } from '@/lib/constants'

const Contact = () => {
  const t = TRANSLATIONS.ca

  return (
    <section id="contacto" className="py-20 px-4 relative overflow-hidden">
      <div className="max-w-4xl mx-auto">
        {/* Background glow */}
        <div className="absolute -top-40 -left-40 w-80 h-80 bg-neon-magenta rounded-full mix-blend-screen filter blur-3xl opacity-20"></div>
        <div className="absolute -bottom-40 -right-40 w-80 h-80 bg-neon-violet rounded-full mix-blend-screen filter blur-3xl opacity-20"></div>

        <div className="relative z-10 text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-black mb-8 neon-glow">{t.contacto}</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* WhatsApp */}
          <div className="p-8 rounded-xl border-2 border-neon-green bg-gradient-to-br from-slate-900 to-slate-800 neon-glow-blue hover:shadow-2xl transition-all">
            <div className="flex justify-center mb-6">
              <FaWhatsapp className="w-16 h-16 text-neon-green" />
            </div>
            <h3 className="text-2xl font-bold text-neon-green mb-3 text-center">{t.solo_whatsapp}</h3>
            <p className="text-gray-300 text-center mb-6">{CONTACT_INFO.phone_formatted}</p>
            <a
              href={CONTACT_INFO.whatsapp_link}
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full btn-primary py-3 rounded-lg text-center font-bold"
            >
              {t.whatsapp}
            </a>
          </div>

          {/* Email */}
          <div className="p-8 rounded-xl border-2 border-neon-blue bg-gradient-to-br from-slate-900 to-slate-800 neon-glow-blue hover:shadow-2xl transition-all">
            <div className="flex justify-center mb-6">
              <FaEnvelope className="w-16 h-16 text-neon-blue" />
            </div>
            <h3 className="text-2xl font-bold text-neon-blue mb-3 text-center">{t.email_contacto}</h3>
            <p className="text-gray-300 text-center mb-6">{CONTACT_INFO.email}</p>
            <a
              href={`mailto:${CONTACT_INFO.email}`}
              className="block w-full btn-neon py-3 rounded-lg text-center font-bold"
            >
              {t.email}
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact
