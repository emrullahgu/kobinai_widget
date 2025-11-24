interface LoadingDotsProps {
  className?: string
}

export function LoadingDots({ className = '' }: LoadingDotsProps) {
  return (
    <div className={`flex space-x-2 ${className}`}>
      <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce"></div>
      <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce delay-100"></div>
      <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce delay-200"></div>
    </div>
  )
}

interface MessageBubbleProps {
  text: string
  sender: 'user' | 'bot'
  timestamp: Date
}

export function MessageBubble({ text, sender, timestamp }: MessageBubbleProps) {
  return (
    <div className={`flex ${sender === 'user' ? 'justify-end' : 'justify-start'}`}>
      <div
        className={`max-w-xs lg:max-w-md px-4 py-3 rounded-lg shadow-md ${
          sender === 'user'
            ? 'bg-blue-600 text-white rounded-br-none'
            : 'bg-slate-700 text-slate-100 rounded-bl-none'
        }`}
      >
        <p className="text-sm break-words">{text}</p>
        <span className="text-xs opacity-70 mt-1 block">
          {timestamp.toLocaleTimeString('tr-TR', {
            hour: '2-digit',
            minute: '2-digit',
          })}
        </span>
      </div>
    </div>
  )
}
