'use client'

import { ReactNode } from 'react'
import { Toaster } from 'react-hot-toast'

export function Providers({ children }: { children: ReactNode }) {
  return (
    <>
      {children}
      <Toaster
        position="bottom-right"
        toastOptions={{
          style: {
            background: '#0f172a',
            color: '#fff',
            border: '1px solid #00d9ff',
            borderRadius: '8px',
            boxShadow: '0 0 10px rgba(0, 217, 255, 0.5)',
          },
        }}
      />
    </>
  )
}
