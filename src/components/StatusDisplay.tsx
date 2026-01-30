'use client'

import { Status } from '@/types'

const statusText: Record<Status, string> = {
  idle: 'Clique no microfone para gravar',
  recording: '🔴 Gravando... clique para parar',
  transcribing: 'Transcrevendo áudio...',
  thinking: 'Gerando resposta...',
  error: 'Ocorreu um erro',
}

//mostra o que ta acontecendo
export function StatusDisplay({ status }: { status: Status }) {
  return <p className="text-gray-500 text-sm mt-4">{statusText[status]}</p>
}

