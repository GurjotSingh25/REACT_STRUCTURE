import { useState, useEffect } from 'react'

export const useChat = () => {
  const [messages, setMessages] = useState([])
  const [inputValue, setInputValue] = useState('')
  const [isConnected, setIsConnected] = useState(false)

  useEffect(() => {
    // Simulate connection
    setTimeout(() => setIsConnected(true), 1200)
  }, [])

  const sendMessage = () => {
    if (!inputValue.trim()) return
    
    const userMsg = {
      id: Date.now(),
      text: inputValue.trim(),
      isUser: true,
      timestamp: Date.now()
    }
    
    setMessages(prev => [...prev, userMsg])
    setInputValue('')

    // Simulate AI response
    setTimeout(() => {
      setMessages(prev => [...prev, {
        id: Date.now() + 1,
        text: "This is a simulated response from the AI assistant! 🚀",
        isUser: false,
        timestamp: Date.now()
      }])
    }, 800)
  }

  return {
    messages,
    inputValue,
    setInputValue,
    sendMessage,
    isConnected
  }
}