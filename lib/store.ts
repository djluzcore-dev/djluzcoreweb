import { create } from 'zustand'
import { supabase } from './supabase'

interface Booking {
  id: string
  nom: string
  correu: string
  telefon: string
  tipus_event: string
  data: string
  hora: string
  notes: string | null
  estat: string
  created_at: string
}

interface BookingStore {
  bookings: Booking[]
  loading: boolean
  error: string | null
  fetchBookings: () => Promise<void>
  createBooking: (booking: Omit<Booking, 'id' | 'created_at'>) => Promise<void>
  updateBooking: (id: string, updates: Partial<Booking>) => Promise<void>
  deleteBooking: (id: string) => Promise<void>
  approveBooking: (id: string) => Promise<void>
  rejectBooking: (id: string) => Promise<void>
}

export const useBookingStore = create<BookingStore>((set) => ({
  bookings: [],
  loading: false,
  error: null,
  
  fetchBookings: async () => {
    set({ loading: true, error: null })
    try {
      const { data, error } = await supabase
        .from('bookings')
        .select('*')
        .order('data', { ascending: false })
      
      if (error) throw error
      set({ bookings: data || [] })
    } catch (error) {
      set({ error: error instanceof Error ? error.message : 'Error fetching bookings' })
    } finally {
      set({ loading: false })
    }
  },
  
  createBooking: async (booking) => {
    set({ loading: true, error: null })
    try {
      const { error } = await supabase
        .from('bookings')
        .insert([{ ...booking, estat: 'pendente' }])
      
      if (error) throw error
      await useBookingStore.getState().fetchBookings()
    } catch (error) {
      set({ error: error instanceof Error ? error.message : 'Error creating booking' })
      throw error
    } finally {
      set({ loading: false })
    }
  },
  
  updateBooking: async (id, updates) => {
    set({ loading: true, error: null })
    try {
      const { error } = await supabase
        .from('bookings')
        .update(updates)
        .eq('id', id)
      
      if (error) throw error
      await useBookingStore.getState().fetchBookings()
    } catch (error) {
      set({ error: error instanceof Error ? error.message : 'Error updating booking' })
    } finally {
      set({ loading: false })
    }
  },
  
  deleteBooking: async (id) => {
    set({ loading: true, error: null })
    try {
      const { error } = await supabase
        .from('bookings')
        .delete()
        .eq('id', id)
      
      if (error) throw error
      await useBookingStore.getState().fetchBookings()
    } catch (error) {
      set({ error: error instanceof Error ? error.message : 'Error deleting booking' })
    } finally {
      set({ loading: false })
    }
  },
  
  approveBooking: async (id) => {
    await useBookingStore.getState().updateBooking(id, { estat: 'aprovada' })
  },
  
  rejectBooking: async (id) => {
    await useBookingStore.getState().updateBooking(id, { estat: 'rebutjada' })
  },
}))

interface AuthStore {
  user: any | null
  isAdmin: boolean
  loading: boolean
  checkAuth: () => Promise<void>
}

export const useAuthStore = create<AuthStore>((set) => ({
  user: null,
  isAdmin: false,
  loading: true,
  
  checkAuth: async () => {
    try {
      const { data: { user } } = await supabase.auth.getUser()
      
      if (user) {
        const { data: profile } = await supabase
          .from('profiles')
          .select('is_admin')
          .eq('id', user.id)
          .single()
        
        set({ user, isAdmin: profile?.is_admin || false })
      } else {
        set({ user: null, isAdmin: false })
      }
    } catch (error) {
      console.error('Auth check error:', error)
      set({ user: null, isAdmin: false })
    } finally {
      set({ loading: false })
    }
  },
}))
