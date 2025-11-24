'use client'

import { useState, useRef, useEffect } from 'react'
import axios from 'axios'
import { Send, Settings, X } from 'lucide-react'
// Video call kaldırıldı

interface Message {
  id: string
  text: string
  sender: 'user' | 'bot'
  timestamp: Date
  imageUrl?: string
}

const AI_MODELS = [
  { id: 'groq', name: '🚀 Groq', desc: 'Ücretsiz, Ultra Hızlı' },
  { id: 'ollama', name: '🏠 Ollama', desc: 'Yerel AI' },
]

export default function AdvancedChatPage() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: 'Merhaba! KobinAI\'ye hoş geldiniz! 🤖\n\nEmrullah Günay tarafından Kobinerji Şirketi için geliştirilmiş yapay zeka asistanınızım.\n\n💬 Nasıl yardımcı olabilirim?\n\nSağ üstteki ayarlar butonundan farklı AI modelleri seçebilirsiniz.\n\n🌐 www.kobinerji.com',
      sender: 'bot',
      timestamp: new Date(),
    },
  ])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [selectedModel, setSelectedModel] = useState('groq')
  const [showSettings, setShowSettings] = useState(false)
  
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!input.trim()) return

    const userMessage: Message = {
      id: Date.now().toString(),
      text: input,
      sender: 'user',
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMessage])
    setInput('')
    setLoading(true)

    try {
      const response = await axios.post('/api/chat', {
        message: input,
        model: selectedModel,
        history: messages,
      })

      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: response.data.reply,
        sender: 'bot',
        timestamp: new Date(),
      }
      setMessages((prev) => [...prev, botMessage])
    } catch (error) {
      console.error('Hata:', error)
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: 'Özür dilerim, bir hata oluştu. Lütfen tekrar deneyiniz.',
        sender: 'bot',
        timestamp: new Date(),
      }
      setMessages((prev) => [...prev, errorMessage])
    } finally {
      setLoading(false)
    }
  }

  // Ses ve resim özellikleri kaldırıldı

  return (
    <div className="h-screen w-full flex flex-col bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 shadow-2xl p-4 backdrop-blur-lg">
        <div className="flex items-center justify-between max-w-6xl mx-auto">
          <div>
            <h1 className="text-white text-2xl font-bold flex items-center gap-2">
              🤖 KobinAI
            </h1>
            <p className="text-blue-100 text-sm">Emrullah Günay - Kobinerji Şirketi tarafından üretilmiştir</p>
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => setShowSettings(!showSettings)}
              className="p-2 bg-white/20 rounded-lg hover:bg-white/30 transition"
            >
              <Settings className="w-6 h-6 text-white" />
            </button>
          </div>
        </div>
      </div>

      {/* Settings Panel */}
      {showSettings && (
        <div className="bg-slate-800/95 backdrop-blur-lg p-4 border-b border-slate-700">
          <div className="max-w-6xl mx-auto">
            <h3 className="text-white font-semibold mb-3">🎛️ AI Model Seçimi</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-2">
              {AI_MODELS.map((model) => (
                <button
                  key={model.id}
                  onClick={() => setSelectedModel(model.id)}
                  className={`p-3 rounded-lg text-left transition ${
                    selectedModel === model.id
                      ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white ring-2 ring-white'
                      : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
                  }`}
                >
                  <div className="font-semibold text-sm">{model.name}</div>
                  <div className="text-xs opacity-75">{model.desc}</div>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Messages Container */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 max-w-6xl w-full mx-auto">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'} animate-fadeIn`}
          >
            <div
              className={`max-w-xs lg:max-w-2xl px-5 py-4 rounded-2xl shadow-xl backdrop-blur-lg ${
                message.sender === 'user'
                  ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-br-none'
                  : 'bg-slate-800/90 text-slate-100 rounded-bl-none border border-slate-700'
              }`}
            >
              {message.imageUrl && (
                <img 
                  src={message.imageUrl} 
                  alt="Uploaded" 
                  className="w-full rounded-lg mb-2 max-h-64 object-cover"
                />
              )}
              <p className="text-sm whitespace-pre-wrap break-words leading-relaxed">{message.text}</p>
              <span className="text-xs opacity-70 mt-2 block">
                {message.timestamp.toLocaleTimeString('tr-TR', {
                  hour: '2-digit',
                  minute: '2-digit',
                })}
              </span>
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex justify-start">
            <div className="bg-slate-800/90 backdrop-blur-lg px-5 py-4 rounded-2xl rounded-bl-none border border-slate-700">
              <div className="flex space-x-2">
                <div className="w-3 h-3 bg-blue-400 rounded-full animate-bounce"></div>
                <div className="w-3 h-3 bg-purple-400 rounded-full animate-bounce delay-100"></div>
                <div className="w-3 h-3 bg-pink-400 rounded-full animate-bounce delay-200"></div>
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Form */}
      <div className="border-t border-slate-700 bg-slate-900/95 backdrop-blur-lg p-4 shadow-2xl">
        <div className="max-w-6xl mx-auto">
          <form onSubmit={handleSendMessage} className="flex gap-2 items-end">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Mesajınızı yazın..."
              disabled={loading}
              className="flex-1 px-5 py-3 bg-slate-800 text-white placeholder-slate-400 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 disabled:opacity-50 border border-slate-700"
            />
            
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="px-6 py-3 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 text-white font-semibold rounded-xl hover:from-blue-700 hover:via-purple-700 hover:to-pink-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-lg flex items-center gap-2"
            >
              <Send className="w-5 h-5" />
              <span>Gönder</span>
            </button>
          </form>
          
          <div className="mt-2 text-center text-xs text-slate-400">
            <a href="https://www.kobinerji.com/" target="_blank" rel="noopener noreferrer" className="hover:text-purple-400 transition">
              www.kobinerji.com
            </a>
          </div>
        </div>
      </div>

    </div>
  )
}
