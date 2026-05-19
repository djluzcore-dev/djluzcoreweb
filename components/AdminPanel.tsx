'use client'

import { useState, useEffect } from 'react'
import { useBookingStore } from '@/lib/store'
import { TRANSLATIONS } from '@/lib/constants'
import { supabase } from '@/lib/supabase'
import toast from 'react-hot-toast'

const AdminPanel = () => {
  const { bookings, loading, fetchBookings, approveBooking, rejectBooking, deleteBooking } = useBookingStore()
  const [filter, setFilter] = useState('todos')
  const [searchTerm, setSearchTerm] = useState('')
  const t = TRANSLATIONS.ca

  useEffect(() => {
    fetchBookings()
  }, [])

  const filteredBookings = bookings.filter((booking: any) => {
    const matchesFilter = filter === 'todos' || booking.estat === filter
    const matchesSearch = booking.nom.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         booking.correu.toLowerCase().includes(searchTerm.toLowerCase())
    return matchesFilter && matchesSearch
  })

  const stats = {
    total: bookings.length,
    pendentes: bookings.filter((b: any) => b.estat === 'pendente').length,
    aprovades: bookings.filter((b: any) => b.estat === 'aprovada').length,
    rebutjades: bookings.filter((b: any) => b.estat === 'rebutjada').length,
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pendente':
        return 'bg-yellow-600 text-yellow-100'
      case 'aprovada':
        return 'bg-green-600 text-green-100'
      case 'rebutjada':
        return 'bg-red-600 text-red-100'
      default:
        return 'bg-gray-600 text-gray-100'
    }
  }

  return (
    <div className="space-y-8">
      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {[
          { label: t.total_reservas, value: stats.total, color: 'neon-blue' },
          { label: t.pendientes, value: stats.pendentes, color: 'neon-violet' },
          { label: t.aprobadas, value: stats.aprovades, color: 'neon-green' },
          { label: t.rechazadas, value: stats.rebutjades, color: 'neon-red' },
        ].map((stat) => (
          <div
            key={stat.label}
            className={`p-6 rounded-lg border-2 border-neon-blue bg-gradient-to-br from-slate-900 to-slate-800 neon-glow-blue`}
          >
            <div className="text-3xl font-black text-neon-blue mb-2">{stat.value}</div>
            <div className="text-gray-400 text-sm">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <input
          type="text"
          placeholder={t.buscar_reservas}
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="flex-1 px-4 py-2 rounded-lg bg-slate-800 border border-neon-blue/30 text-white"
        />
        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="px-4 py-2 rounded-lg bg-slate-800 border border-neon-blue/30 text-white"
        >
          <option value="todos">Totes les reserves</option>
          <option value="pendente">Pendents</option>
          <option value="aprovada">Aprovades</option>
          <option value="rebutjada">Rebutjades</option>
        </select>
      </div>

      {/* Bookings Table */}
      <div className="bg-slate-900/50 rounded-lg border border-neon-blue/30 overflow-x-auto">
        <table className="w-full">
          <thead className="border-b border-neon-blue/30">
            <tr>
              <th className="px-4 py-3 text-left text-neon-blue font-bold">Nom</th>
              <th className="px-4 py-3 text-left text-neon-blue font-bold">Correu</th>
              <th className="px-4 py-3 text-left text-neon-blue font-bold">Data</th>
              <th className="px-4 py-3 text-left text-neon-blue font-bold">Hora</th>
              <th className="px-4 py-3 text-left text-neon-blue font-bold">Estat</th>
              <th className="px-4 py-3 text-left text-neon-blue font-bold">Accions</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan={6} className="px-4 py-4 text-center text-gray-400">
                  {t.cargando}
                </td>
              </tr>
            ) : filteredBookings.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-4 py-4 text-center text-gray-400">
                  {t.sin_datos}
                </td>
              </tr>
            ) : (
              filteredBookings.map((booking: any) => (
                <tr key={booking.id} className="border-b border-neon-blue/10 hover:bg-slate-800/50 transition-colors">
                  <td className="px-4 py-3 text-white">{booking.nom}</td>
                  <td className="px-4 py-3 text-gray-400 text-sm">{booking.correu}</td>
                  <td className="px-4 py-3 text-white">{booking.data}</td>
                  <td className="px-4 py-3 text-white">{booking.hora}</td>
                  <td className="px-4 py-3">
                    <span className={`px-3 py-1 rounded-full text-xs font-bold ${getStatusColor(booking.estat)}`}>
                      {booking.estat}
                    </span>
                  </td>
                  <td className="px-4 py-3 flex gap-2">
                    {booking.estat === 'pendente' && (
                      <>
                        <button
                          onClick={() => approveBooking(booking.id)}
                          className="px-3 py-1 bg-green-600 text-white rounded text-xs font-bold hover:bg-green-700"
                        >
                          ✓ {t.aprobar}
                        </button>
                        <button
                          onClick={() => rejectBooking(booking.id)}
                          className="px-3 py-1 bg-red-600 text-white rounded text-xs font-bold hover:bg-red-700"
                        >
                          ✕ {t.rechazar}
                        </button>
                      </>
                    )}
                    <button
                      onClick={() => {
                        if (confirm(t.confirmar_eliminar)) {
                          deleteBooking(booking.id)
                        }
                      }}
                      className="px-3 py-1 bg-red-800 text-white rounded text-xs font-bold hover:bg-red-900"
                    >
                      🗑 {t.eliminar}
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default AdminPanel
