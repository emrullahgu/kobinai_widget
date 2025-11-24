import axios from 'axios'

// Chat API ile iletişim kurmak için utility fonksiyonları

interface ChatMessage {
  id: string
  text: string
  sender: 'user' | 'bot'
  timestamp: Date
}

interface ChatResponse {
  reply: string
}

/**
 * Kullanıcı mesajını AI'ya gönder ve cevap al
 */
export async function sendMessage(message: string, history: ChatMessage[]): Promise<string> {
  try {
    const response = await axios.post<ChatResponse>('/api/chat', {
      message,
      history,
    })

    return response.data.reply
  } catch (error) {
    console.error('Chat API Error:', error)
    throw new Error('Mesaj gönderilemedi. Lütfen tekrar deneyin.')
  }
}

/**
 * Mesaj ID'si oluştur
 */
export function generateMessageId(): string {
  return Date.now().toString()
}

/**
 * Yeni bir mesaj nesnesi oluştur
 */
export function createMessage(
  text: string,
  sender: 'user' | 'bot'
): ChatMessage {
  return {
    id: generateMessageId(),
    text,
    sender,
    timestamp: new Date(),
  }
}

/**
 * Konuşma geçmişini yerel depolamaya kaydet
 */
export function saveConversation(messages: ChatMessage[], key: string = 'chatHistory'): void {
  if (typeof window !== 'undefined') {
    localStorage.setItem(key, JSON.stringify(messages))
  }
}

/**
 * Konuşma geçmişini yerel depolamadan yükle
 */
export function loadConversation(key: string = 'chatHistory'): ChatMessage[] {
  if (typeof window !== 'undefined') {
    const saved = localStorage.getItem(key)
    if (saved) {
      try {
        return JSON.parse(saved)
      } catch (error) {
        console.error('Failed to load conversation:', error)
      }
    }
  }
  return []
}

/**
 * Konuşma geçmişini temizle
 */
export function clearConversation(key: string = 'chatHistory'): void {
  if (typeof window !== 'undefined') {
    localStorage.removeItem(key)
  }
}
