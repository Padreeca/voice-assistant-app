import { NextRequest, NextResponse } from 'next/server'

//recebe mensagem e manda pro chatgpt responder
export async function POST(request: NextRequest) {
  try {
    const { message } = await request.json()

    if (!message) {
      return NextResponse.json({ error: 'sem mensagem' }, { status: 400 })
    }

    const res = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
      },
      body: JSON.stringify({
        model: 'gpt-4o-mini',
        messages: [
          { role: 'system', content: 'responda em portugues de forma clara e objetiva' },
          { role: 'user', content: message },
        ],
        max_tokens: 500,
      }),
    })

    if (!res.ok) {
      const err = await res.json()
      return NextResponse.json({ error: err.error?.message || 'erro no chat' }, { status: res.status })
    }

    const data = await res.json()
    return NextResponse.json({ reply: data.choices[0]?.message?.content || '' })

  } catch (error) {
    console.error(error)
    return NextResponse.json({ error: 'erro no servidor' }, { status: 500 })
  }
}
