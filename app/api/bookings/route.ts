import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { nom, correu, telefon, tipus_event, data, hora, notes } = body

    // Here you would integrate with email service (Resend, SendGrid, etc.)
    // For now, we just return success
    console.log('Booking received:', { nom, correu, telefon, tipus_event, data, hora, notes })

    return NextResponse.json(
      { message: 'Reserva enviada correctament', success: true },
      { status: 200 }
    )
  } catch (error) {
    console.error('Error:', error)
    return NextResponse.json(
      { error: 'Error al processar la reserva' },
      { status: 500 }
    )
  }
}
