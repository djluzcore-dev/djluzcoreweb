'use client'

import { useState } from 'react'
import { TRANSLATIONS, EVENT_TYPES } from '@/lib/constants'
import toast from 'react-hot-toast'
import { supabase } from '@/lib/supabase'

interface BookingModalProps {
  onClose: () => void
}

const BookingModal = ({ onClose }: BookingModalProps) => {
  const [formData, setFormData] = useState({
    nom: '',
    correu: '',
    telefon: '',
    tipus_event: '',
    data: '',
    hora: '',
    notes: '',
  })
  const [loading, setLoading] = useState(false)
  const t = TRANSLATIONS.ca

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      // Validate form
      if (!formData.nom || !formData.correu || !formData.telefon || !formData.tipus_event || !formData.data || !formData.hora) {
        toast.error('Completa tots els camps requerits')
        setLoading(false)
        return
      }

      // Save to Supabase
      const { error } = await supabase
        .from('bookings')
        .insert([
          {
            ...formData,
            estat: 'pendente',
          },
        ])

      if (error) throw error

      // Send email
      await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })

      toast.success(t.reserva_exitosa)
      setFormData({
        nom: '',
        correu: '',
        telefon: '',
        tipus_event: '',
        data: '',
        hora: '',
        notes: '',
      })
      setTimeout(() => onClose(), 1500)
    } catch (error) {
      console.error('Error:', error)
      toast.error(t.reserva_error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="modal-content bg-slate-900 border-2 border-neon-blue rounded-2xl p-8 max-w-md w-full neon-glow-blue">
        <h2 className="text-3xl font-black mb-6 text-neon-blue text-center">{t.reserva}</h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            name="nom"
            placeholder={t.nombre}
            value={formData.nom}
            onChange={handleChange}
            required
            className="w-full px-4 py-3 rounded-lg bg-slate-800 border border-neon-blue/30 text-white placeholder-gray-400 focus:border-neon-blue focus:outline-none focus:ring-2 focus:ring-neon-blue/20"
          />
          <input
            type="email"
            name="correu"
            placeholder={t.email}
            value={formData.correu}
            onChange={handleChange}
            required
            className="w-full px-4 py-3 rounded-lg bg-slate-800 border border-neon-blue/30 text-white placeholder-gray-400 focus:border-neon-blue focus:outline-none focus:ring-2 focus:ring-neon-blue/20"
          />
          <input
            type="tel"
            name="telefon"
            placeholder={t.telefono}
            value={formData.telefon}
            onChange={handleChange}
            required
            className="w-full px-4 py-3 rounded-lg bg-slate-800 border border-neon-blue/30 text-white placeholder-gray-400 focus:border-neon-blue focus:outline-none focus:ring-2 focus:ring-neon-blue/20"
          />
          <select
            name="tipus_event"
            value={formData.tipus_event}
            onChange={handleChange}
            required
            className="w-full px-4 py-3 rounded-lg bg-slate-800 border border-neon-blue/30 text-white focus:border-neon-blue focus:outline-none focus:ring-2 focus:ring-neon-blue/20"
          >
            <option value="">{t.tipo_evento}</option>
            {EVENT_TYPES.map(type => (
              <option key={type} value={type}>{type}</option>
            ))}
          </select>
          <input
            type="date"
            name="data"
            value={formData.data}
            onChange={handleChange}
            required
            className="w-full px-4 py-3 rounded-lg bg-slate-800 border border-neon-blue/30 text-white focus:border-neon-blue focus:outline-none focus:ring-2 focus:ring-neon-blue/20"
          />
          <input
            type="time"
            name="hora"
            value={formData.hora}
            onChange={handleChange}
            required
            className="w-full px-4 py-3 rounded-lg bg-slate-800 border border-neon-blue/30 text-white focus:border-neon-blue focus:outline-none focus:ring-2 focus:ring-neon-blue/20"
          />
          <textarea
            name="notes"
            placeholder={t.notas}
            value={formData.notes}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-lg bg-slate-800 border border-neon-blue/30 text-white placeholder-gray-400 focus:border-neon-blue focus:outline-none focus:ring-2 focus:ring-neon-blue/20 resize-none h-24"
          />

          <div className="flex gap-4 pt-4">
            <button
              type="submit"
              disabled={loading}
              className="flex-1 btn-primary py-3 rounded-lg font-bold disabled:opacity-50"
            >
              {loading ? t.cargando : t.enviar_reserva}
            </button>
            <button
              type="button"
              onClick={onClose}
              className="flex-1 btn-neon py-3 rounded-lg font-bold"
            >
              {t.cerrar}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default BookingModal
