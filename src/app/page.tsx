'use client'

import { useVoiceRecorder } from '@/hooks/useVoiceRecorder'
import { RecordButton } from '@/components/RecordButton'
import { StatusDisplay } from '@/components/StatusDisplay'
import { MessageList } from '@/components/MessageList'
import { ErrorMessage } from '@/components/ErrorMessage'

export default function Home() {
  const { status, messages, error, startRecording, stopRecording, clearError } = useVoiceRecorder()

  return (
    <main className="min-h-screen bg-gray-50">
      <div className="max-w-xl mx-auto px-4 py-8">
        
        {/* header */}
        <h1 className="text-2xl font-bold text-center mb-8">Assistente de Voz</h1>

        {/* gravador */}
        <div className="flex flex-col items-center py-8">
          <RecordButton status={status} onStart={startRecording} onStop={stopRecording} />
          <StatusDisplay status={status} />
        </div>

        {/* erro */}
        {error && <ErrorMessage message={error} onClose={clearError} />}

        {/* mensagens */}
        <div className="bg-white rounded-xl shadow-sm border p-4 mt-6">
          <MessageList messages={messages} />
        </div>
      </div>
    </main>
  )
}


