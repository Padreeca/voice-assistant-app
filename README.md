# Assistente de Voz

Um app simples que grava sua voz, transcreve usando a API do Whisper e responde usando o ChatGPT.

![Next.js](https://img.shields.io/badge/Next.js-14-black) ![TypeScript](https://img.shields.io/badge/TypeScript-5-blue) ![Tailwind](https://img.shields.io/badge/Tailwind-3-38bdf8)

## Como funciona

1. Você clica no microfone e fala algo
2. O áudio é enviado pro Whisper que transcreve pra texto
3. O texto vai pro ChatGPT que gera uma resposta
4. A conversa aparece na tela tipo um chat

## Rodando o projeto

```bash
# instala as dependências
npm install

# cria o arquivo .env.local com sua API key da OpenAI
echo "OPENAI_API_KEY=sua-key-aqui" > .env.local

# roda o projeto
npm run dev
```

Acessa http://localhost:3000

## Estrutura

```
src/
├── app/
│   ├── api/
│   │   ├── chat/          # rota que chama o ChatGPT
│   │   └── transcribe/    # rota que chama o Whisper
│   ├── page.tsx           # página principal
│   └── layout.tsx
├── components/
│   ├── RecordButton.tsx   # botão de gravar
│   ├── StatusDisplay.tsx  # mostra o status (gravando, transcrevendo...)
│   ├── MessageList.tsx    # lista de mensagens
│   └── ErrorMessage.tsx   # componente de erro
├── hooks/
│   └── useVoiceRecorder.ts # lógica de gravação e chamadas de API
└── types/
    └── index.ts
```

## Tecnologias

- **Next.js 14** - framework React com API Routes
- **TypeScript** - tipagem
- **Tailwind CSS** - estilização
- **Lucide React** - ícones
- **OpenAI API** - Whisper (transcrição) + GPT-4o-mini (chat)

## Por que API Routes?

A chave da OpenAI fica no servidor (sem o prefixo `NEXT_PUBLIC_`), então não aparece no browser. Mais seguro assim.

## Requisitos

- Node.js 18+
- API key da OpenAI com acesso ao Whisper e Chat Completions
- Navegador com suporte a MediaRecorder (Chrome, Firefox, Edge, Safari 14.1+)
