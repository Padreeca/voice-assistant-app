import { NextRequest, NextResponse } from 'next/server'

// ecebe audio e manda pro whisper transcrever
export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData()
    const audio = formData.get('audio')

    if (!audio) {
      return NextResponse.json({ error: 'sem audio' }, { status: 400 })
    }

    //monta o form pra openai
    const openaiForm = new FormData()
    openaiForm.append('file', audio)
    openaiForm.append('model', 'whisper-1')
    openaiForm.append('language', 'pt')

    const res = await fetch('https://api.openai.com/v1/audio/transcriptions', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
      },
      body: openaiForm,
    })

    if (!res.ok) {
      const err = await res.json()
      return NextResponse.json({ error: err.error?.message || 'erro na transcricao' }, { status: res.status })
    }

    const data = await res.json()
    return NextResponse.json({ text: data.text })

  } catch (error) {
    console.error(error)
    return NextResponse.json({ error: 'erro no servidor' }, { status: 500 })
  }
}
