'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { useAuthStore } from '@/lib/store'
import { supabase } from '@/lib/supabase'
import AdminPanel from '@/components/AdminPanel'
import { TRANSLATIONS } from '@/lib/constants'
import toast from 'react-hot-toast'

const AdminPage = () => {
  const router = useRouter()
  const { user, isAdmin, loading, checkAuth } = useAuthStore()
  const [mounted, setMounted] = useState(false)
  const t = TRANSLATIONS.ca

  useEffect(() => {
    setMounted(true)
    checkAuth()
  }, [])

  useEffect(() => {
    if (mounted && !loading) {
      if (!user) {
        router.push('/admin/login')
      } else if (!isAdmin) {
        toast.error(t.acceso_denegado)
        router.push('/')
      }
    }
  }, [mounted, loading, user, isAdmin, router])

  if (!mounted || loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-2xl font-bold neon-glow">{t.cargando}</div>
      </div>
    )
  }

  if (!user || !isAdmin) {
    return null
  }

  const handleLogout = async () => {
    await supabase.auth.signOut()
    toast.success('Sessió tancada')
    router.push('/')
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-white p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-12">
          <div>
            <h1 className="text-4xl font-black neon-glow mb-2">DjLuzCore</h1>
            <p className="text-neon-blue font-bold">{t.modo_admin}</p>
          </div>
          <button
            onClick={handleLogout}
            className="btn-neon px-6 py-3 rounded-lg font-bold"
          >
            {t.cerrar_sesion}
          </button>
        </div>

        {/* Admin Panel */}
        <AdminPanel />
      </div>
    </div>
  )
}

export default AdminPage
