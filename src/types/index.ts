export interface Message {
  id: string
  role: 'user' | 'assistant'
  content: string
}

export type Status = 'idle' | 'recording' | 'transcribing' | 'thinking' | 'error'
