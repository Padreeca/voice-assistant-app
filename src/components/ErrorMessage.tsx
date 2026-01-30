'use client'

//mostra erro com botao pra fechar
export function ErrorMessage({ message, onClose }: { message: string, onClose: () => void }) {
  return (
    <div className="bg-red-50 border border-red-200 rounded-lg p-4 flex justify-between items-center">
      <p className="text-red-600 text-sm">{message}</p>
      <button onClick={onClose} className="text-red-400 hover:text-red-600">✕</button>
    </div>
  )
}

