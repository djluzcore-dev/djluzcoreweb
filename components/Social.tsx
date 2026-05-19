'use client'

import { FaInstagram, FaTiktok, FaYoutube, FaWhatsapp } from 'react-icons/fa'
import { TRANSLATIONS, SOCIAL_LINKS } from '@/lib/constants'

const Social = () => {
  const t = TRANSLATIONS.ca

  const socials = [
    { icon: FaInstagram, label: 'Instagram', url: SOCIAL_LINKS.instagram, color: 'text-pink-500' },
    { icon: FaTiktok, label: 'TikTok', url: SOCIAL_LINKS.tiktok, color: 'text-white' },
    { icon: FaYoutube, label: 'YouTube', url: SOCIAL_LINKS.youtube, color: 'text-red-600' },
    { icon: FaWhatsapp, label: 'WhatsApp', url: SOCIAL_LINKS.whatsapp_community, color: 'text-green-500' },
  ]

  return (
    <section className="py-20 px-4 relative overflow-hidden">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-black mb-8 neon-glow">Xarxes Socials</h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
          {socials.map((social) => {
            const Icon = social.icon
            return (
              <a
                key={social.label}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="p-6 rounded-xl border-2 border-neon-blue bg-gradient-to-br from-slate-900 to-slate-800 hover:shadow-2xl transition-all transform hover:scale-110 neon-glow-blue"
              >
                <Icon className={`w-12 h-12 mx-auto mb-3 ${social.color}`} />
                <p className="text-center font-bold text-sm text-neon-blue">{social.label}</p>
              </a>
            )
          })}
        </div>

        <div className="text-center">
          <a
            href={SOCIAL_LINKS.whatsapp_community}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block btn-primary px-8 py-4 rounded-lg text-lg font-bold"
          >
            {t.unete_comunidad}
          </a>
        </div>
      </div>
    </section>
  )
}

export default Social
