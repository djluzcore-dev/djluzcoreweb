'use client'

import { useState, useEffect } from 'react'
import { TRANSLATIONS, HOURS } from '@/lib/constants'
import { supabase } from '@/lib/supabase'

type ViewType = 'month' | 'week' | 'day'

interface DayStatus {
  date: string
  status: 'available' | 'booked' | 'blocked'
}

const Calendar = () => {
  const [currentDate, setCurrentDate] = useState(new Date())
  const [viewType, setViewType] = useState<ViewType>('month')
  const [dayStatus, setDayStatus] = useState<Map<string, DayStatus>>(new Map())
  const [selectedDate, setSelectedDate] = useState<string | null>(null)
  const [selectedHour, setSelectedHour] = useState<string | null>(null)
  const t = TRANSLATIONS.ca

  useEffect(() => {
    fetchBookings()
  }, [currentDate])

  const fetchBookings = async () => {
    try {
      // Fetch bookings
      const { data: bookings } = await supabase
        .from('bookings')
        .select('data, estat')
        .gte('data', new Date(currentDate.getFullYear(), currentDate.getMonth(), 1).toISOString().split('T')[0])
        .lte('data', new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 0).toISOString().split('T')[0])

      // Fetch blocked dates
      const { data: blocked } = await supabase
        .from('blocked_dates')
        .select('data')

      const statusMap = new Map<string, DayStatus>()

      bookings?.forEach((booking: any) => {
        statusMap.set(booking.data, { date: booking.data, status: 'booked' })
      })

      blocked?.forEach((block: any) => {
        statusMap.set(block.data, { date: block.data, status: 'blocked' })
      })

      setDayStatus(statusMap)
    } catch (error) {
      console.error('Error fetching bookings:', error)
    }
  }

  const getDaysInMonth = (date: Date) => {
    return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate()
  }

  const getFirstDayOfMonth = (date: Date) => {
    return new Date(date.getFullYear(), date.getMonth(), 1).getDay()
  }

  const getDayStatus = (day: number) => {
    const dateStr = `${currentDate.getFullYear()}-${String(currentDate.getMonth() + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`
    return dayStatus.get(dateStr)?.status || 'available'
  }

  const formatDate = (day: number) => {
    return `${currentDate.getFullYear()}-${String(currentDate.getMonth() + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'available':
        return 'bg-gradient-to-br from-neon-green to-green-600 border-neon-green text-white'
      case 'booked':
        return 'bg-gradient-to-br from-neon-red to-red-600 border-neon-red text-white'
      case 'blocked':
        return 'bg-gradient-to-br from-gray-600 to-gray-700 border-gray-500 text-gray-300'
      default:
        return 'bg-slate-800 border-slate-600 text-white hover:border-neon-blue'
    }
  }

  const days = Array.from({ length: getDaysInMonth(currentDate) }, (_, i) => i + 1)
  const firstDay = getFirstDayOfMonth(currentDate)

  return (
    <section className="py-20 px-4 relative overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-black mb-12 text-center neon-glow">
          {t.calendario}
        </h2>

        {/* View Type Selector */}
        <div className="flex justify-center gap-4 mb-8">
          {(['month', 'week', 'day'] as ViewType[]).map((type) => (
            <button
              key={type}
              onClick={() => setViewType(type)}
              className={`px-6 py-2 rounded-lg font-bold transition-all ${
                viewType === type
                  ? 'bg-neon-blue text-slate-900 shadow-neon-blue'
                  : 'border-2 border-neon-blue text-neon-blue hover:bg-neon-blue hover:text-slate-900'
              }`}
            >
              {type === 'month' ? t.mes : type === 'week' ? t.semana : t.dia}
            </button>
          ))}
        </div>

        {/* Calendar Grid */}
        <div className="bg-slate-900/50 backdrop-blur border border-neon-blue/30 rounded-xl p-8 mb-8 neon-glow-blue">
          {/* Month Navigation */}
          <div className="flex justify-between items-center mb-8">
            <button
              onClick={() => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1))}
              className="btn-neon px-4 py-2"
            >
              ← Anterior
            </button>
            <h3 className="text-2xl font-bold text-neon-blue">
              {currentDate.toLocaleDateString('ca-ES', { month: 'long', year: 'numeric' })}
            </h3>
            <button
              onClick={() => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1))}
              className="btn-neon px-4 py-2"
            >
              Següent →
            </button>
          </div>

          {/* Weekday Headers */}
          <div className="grid grid-cols-7 gap-2 mb-4">
            {['Dg', 'Dl', 'Dm', 'Dc', 'Dj', 'Dv', 'Ds'].map((day) => (
              <div key={day} className="text-center font-bold text-neon-blue py-2">
                {day}
              </div>
            ))}
          </div>

          {/* Calendar Days */}
          <div className="grid grid-cols-7 gap-2">
            {/* Empty cells for days before month starts */}
            {Array.from({ length: firstDay }).map((_, i) => (
              <div key={`empty-${i}`} className="aspect-square" />
            ))}

            {/* Days */}
            {days.map((day) => {
              const status = getDayStatus(day)
              const dateStr = formatDate(day)

              return (
                <button
                  key={day}
                  onClick={() => setSelectedDate(dateStr)}
                  className={`aspect-square rounded-lg border-2 font-bold text-sm md:text-base transition-all ${
                    selectedDate === dateStr ? 'ring-2 ring-neon-blue scale-110' : ''
                  } ${
                    getStatusColor(status)
                  } hover:shadow-lg`}
                >
                  {day}
                </button>
              )
            })}
          </div>
        </div>

        {/* Selected Date Hours */}
        {selectedDate && (
          <div className="bg-slate-900/50 backdrop-blur border border-neon-violet/30 rounded-xl p-8 neon-glow-violet">
            <h3 className="text-2xl font-bold mb-6 text-neon-violet">
              Hores disponibles per a {selectedDate}
            </h3>
            <div className="grid grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-3">
              {HOURS.map((hour) => (
                <button
                  key={hour}
                  onClick={() => setSelectedHour(hour)}
                  className={`py-2 rounded-lg font-bold transition-all ${
                    selectedHour === hour
                      ? 'bg-neon-magenta text-slate-900 shadow-neon-magenta scale-110'
                      : 'border-2 border-neon-magenta text-neon-magenta hover:bg-neon-magenta/20'
                  }`}
                >
                  {hour}
                </button>
              ))}
            </div>
            {selectedHour && (
              <p className="mt-6 text-center text-neon-green text-lg font-bold">
                ✓ Seleccionat: {selectedDate} a les {selectedHour}
              </p>
            )}
          </div>
        )}

        {/* Legend */}
        <div className="grid grid-cols-3 gap-4 mt-12">
          <div className="p-4 rounded-lg border-2 border-neon-green bg-neon-green/10">
            <div className="text-neon-green font-bold">● {t.disponible}</div>
          </div>
          <div className="p-4 rounded-lg border-2 border-neon-red bg-neon-red/10">
            <div className="text-neon-red font-bold">● {t.reservado}</div>
          </div>
          <div className="p-4 rounded-lg border-2 border-gray-500 bg-gray-500/10">
            <div className="text-gray-400 font-bold">● {t.bloqueado}</div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Calendar
