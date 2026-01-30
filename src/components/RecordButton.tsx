'use client'

import { Mic, Square, Loader2 } from 'lucide-react'
import { Status } from '@/types'

interface Props {
  status: Status
  onStart: () => void
  onStop: () => void
}

//botao de gravar audio
export function RecordButton({ status, onStart, onStop }: Props) {
  const isRecording = status === 'recording'
  const isLoading = status === 'transcribing' || status === 'thinking'

  function handleClick() {
    if (isRecording) {
      onStop()
    } else if (!isLoading) {
      onStart()
    }
  }

  return (
    <button
      onClick={handleClick}
      disabled={isLoading}
      className={`
        w-20 h-20 rounded-full flex items-center justify-center text-white shadow-lg
        ${isRecording ? 'bg-red-500 animate-pulse' : isLoading ? 'bg-gray-400' : 'bg-blue-500 hover:bg-blue-600'}
      `}
    >
      {isLoading ? (
        <Loader2 className="w-8 h-8 animate-spin" />
      ) : isRecording ? (
        <Square className="w-8 h-8" />
      ) : (
        <Mic className="w-8 h-8" />
      )}
    </button>
  )
}

