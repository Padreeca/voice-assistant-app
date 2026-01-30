'use client'

import { useState, useRef } from 'react'
import { Status, Message } from '@/types'

//hook que controla a gravacao e processamento do audio
export function useVoiceRecorder() {
  const [status, setStatus] = useState<Status>('idle')
  const [messages, setMessages] = useState<Message[]>([])
  const [error, setError] = useState('')

  const recorderRef = useRef<MediaRecorder | null>(null)
  const chunksRef = useRef<Blob[]>([])

  //comeca a gravar
  async function startRecording() {
    try {
      setError('')
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
      
      const recorder = new MediaRecorder(stream)
      recorderRef.current = recorder
      chunksRef.current = []

      recorder.ondataavailable = (e) => {
        if (e.data.size > 0) chunksRef.current.push(e.data)
      }

      recorder.onstop = async () => {
        stream.getTracks().forEach(t => t.stop())
        const audioBlob = new Blob(chunksRef.current, { type: 'audio/webm' })
        await processAudio(audioBlob)
      }

      recorder.start()
      setStatus('recording')
    } catch {
      setError('Não foi possível acessar o microfone. Verifique as permissões.')
      setStatus('error')
    }
  }

  //para a gravacao
  function stopRecording() {
    if (recorderRef.current?.state !== 'inactive') {
      recorderRef.current?.stop()
    }
  }

  //manda o audio pro backend e pega a resposta
  async function processAudio(audioBlob: Blob) {
    try {
      //transcreve o audio
      setStatus('transcribing')
      const formData = new FormData()
      formData.append('audio', audioBlob, 'audio.webm')

      const transcribeRes = await fetch('/api/transcribe', {
        method: 'POST',
        body: formData,
      })

      if (!transcribeRes.ok) throw new Error('erro na transcricao')
      const { text } = await transcribeRes.json()

      //adiciona msg do usuario
      setMessages(prev => [...prev, {
        id: Date.now().toString(),
        role: 'user',
        content: text,
      }])

      //pega resposta do chatgpt
      setStatus('thinking')
      const chatRes = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: text }),
      })

      if (!chatRes.ok) throw new Error('erro no chat')
      const { reply } = await chatRes.json()

      //adiciona resposta do assistente
      setMessages(prev => [...prev, {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: reply,
      }])

      setStatus('idle')
    } catch {
      setError('Algo deu errado. Tente novamente.')
      setStatus('error')
    }
  }

  function clearError() {
    setError('')
    setStatus('idle')
  }

  return { status, messages, error, startRecording, stopRecording, clearError }
}

