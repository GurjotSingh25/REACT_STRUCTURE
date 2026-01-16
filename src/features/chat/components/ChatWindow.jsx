import { useChat } from '../hooks/useChat'

export default function ChatWindow() {
  const { messages, inputValue, setInputValue, sendMessage, isConnected } = useChat()

  return (
    <div className="h-[70vh] flex flex-col border border-slate-700 rounded-xl bg-slate-900/40 backdrop-blur-sm">
      <div className="p-4 border-b border-slate-700 flex items-center gap-3">
        <div className={`w-3 h-3 rounded-full ${isConnected ? 'bg-green-500' : 'bg-red-500 animate-pulse'}`} />
        <span className="font-medium">AI Assistant</span>
      </div>

      <div className="flex-1 p-5 overflow-y-auto space-y-4">
        {messages.map((msg) => (
          <div key={msg.id} className={`flex ${msg.isUser ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[80%] px-4 py-2.5 rounded-2xl ${msg.isUser 
              ? 'bg-blue-600 text-white' 
              : 'bg-slate-800 text-slate-100'}`}>
              {msg.text}
              <div className="text-xs opacity-60 mt-1">
                {new Date(msg.timestamp).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="p-4 border-t border-slate-700">
        <div className="flex gap-3">
          <input
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
            placeholder="Type your message..."
            className="flex-1 bg-slate-800 border border-slate-700 rounded-xl px-5 py-3 focus:outline-none focus:border-blue-500"
          />
          <button
            onClick={sendMessage}
            className="px-6 bg-blue-600 hover:bg-blue-700 rounded-xl font-medium transition-colors"
          >
            Send
          </button>
        </div>
      </div>
    </div>
  )
}