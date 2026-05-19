'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { supabase } from '@/lib/supabase'
import { TRANSLATIONS } from '@/lib/constants'
import toast from 'react-hot-toast'

const AdminLogin = () => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const router = useRouter()
  const t = TRANSLATIONS.ca

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      })

      if (error) throw error

      // Check if user is admin
      const { data: profile } = await supabase
        .from('profiles')
        .select('is_admin')
        .eq('id', data.user.id)
        .single()

      if (!profile?.is_admin) {
        await supabase.auth.signOut()
        toast.error(t.acceso_denegado)
        return
      }

      toast.success('Iniciat sessió correctament')
      router.push('/admin')
    } catch (error: any) {
      toast.error(error.message || t.error_login)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        <div className="bg-slate-900/80 backdrop-blur border-2 border-neon-blue rounded-2xl p-8 neon-glow-blue">
          <h1 className="text-4xl font-black text-center mb-2 neon-glow">DjLuzCore</h1>
          <p className="text-center text-neon-blue text-sm mb-8">{t.modo_admin}</p>

          <form onSubmit={handleLogin} className="space-y-6">
            <input
              type="email"
              placeholder={t.usuario}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full px-4 py-3 rounded-lg bg-slate-800 border border-neon-blue/30 text-white placeholder-gray-400 focus:border-neon-blue focus:outline-none focus:ring-2 focus:ring-neon-blue/20"
            />
            <input
              type="password"
              placeholder={t.contrasena}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full px-4 py-3 rounded-lg bg-slate-800 border border-neon-blue/30 text-white placeholder-gray-400 focus:border-neon-blue focus:outline-none focus:ring-2 focus:ring-neon-blue/20"
            />
            <button
              type="submit"
              disabled={loading}
              className="w-full btn-primary py-3 rounded-lg font-bold disabled:opacity-50"
            >
              {loading ? t.cargando : t.iniciar_sesion}
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}

export default AdminLogin
