import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || ''
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || ''

if (!supabaseUrl || !supabaseAnonKey) {
  console.warn('⚠️ Supabase credentials not configured')
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

export type Tables = {
  bookings: {
    Row: {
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
  }
  blocked_dates: {
    Row: {
      id: string
      data: string
      created_at: string
    }
  }
  available_hours: {
    Row: {
      id: string
      dia_setmana: string
      hora_inici: string
      hora_fi: string
    }
  }
  profiles: {
    Row: {
      id: string
      email: string
      is_admin: boolean
      created_at: string
    }
  }
}
