"use client"

import { useState, useRef, useEffect } from "react"
import "./ChatbotSection.css"

function ChatbotSection() {
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: "Hello! I'm LegalEase AI, your legal assistant for Indian law. Ask me anything about Indian laws, regulations, and legal procedures.",
      sender: "bot",
      timestamp: new Date(),
    },
  ])
  const [inputValue, setInputValue] = useState("")
  const [loading, setLoading] = useState(false)
  const messagesEndRef = useRef(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSendMessage = async (e) => {
    e.preventDefault()

    if (!inputValue.trim()) return

    // Add user message
    const userMessage = {
      id: messages.length + 1,
      text: inputValue,
      sender: "user",
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMessage])
    setInputValue("")
    setLoading(true)

    try {
      const response = await fetch("http://localhost:8000/api/chatbot/ask", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message: inputValue,
          context: "Indian law",
        }),
      })

      if (response.ok) {
        const data = await response.json()
        const botMessage = {
          id: messages.length + 2,
          text: data.response,
          sender: "bot",
          source: data.source,
          confidence: data.confidence,
          timestamp: new Date(),
        }
        setMessages((prev) => [...prev, botMessage])
      } else {
        throw new Error("Failed to get response")
      }
    } catch (error) {
      const errorMessage = {
        id: messages.length + 2,
        text: "Sorry, I couldn't process your request. Please try again.",
        sender: "bot",
        timestamp: new Date(),
      }
      setMessages((prev) => [...prev, errorMessage])
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="chatbot-section">
      <div className="chatbot-header">
        <h2>⚖️ Ask Legal Questions</h2>
        <p>Get instant answers about Indian law from our AI assistant</p>
      </div>

      <div className="chat-container">
        <div className="messages-area">
          {messages.map((message) => (
            <div key={message.id} className={`message ${message.sender}`}>
              <div className="message-content">
                <p>{message.text}</p>
                {message.source && (
                  <div className="message-meta">
                    <span className="source">Source: {message.source}</span>
                    <span className="confidence">Confidence: {(message.confidence * 100).toFixed(0)}%</span>
                  </div>
                )}
              </div>
            </div>
          ))}
          {loading && (
            <div className="message bot">
              <div className="message-content">
                <div className="typing-indicator">
                  <span></span>
                  <span></span>
                  <span></span>
                </div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        <form className="input-area" onSubmit={handleSendMessage}>
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="Ask a legal question..."
            disabled={loading}
            className="message-input"
          />
          <button type="submit" disabled={loading || !inputValue.trim()} className="send-button">
            {loading ? "⏳" : "📤"}
          </button>
        </form>
      </div>

      <div className="quick-topics">
        <h3>Quick Topics</h3>
        <div className="topics-grid">
          <button className="topic-btn">Indian Penal Code</button>
          <button className="topic-btn">Constitution</button>
          <button className="topic-btn">Property Rights</button>
          <button className="topic-btn">Labor Laws</button>
          <button className="topic-btn">Family Law</button>
          <button className="topic-btn">Criminal Law</button>
        </div>
      </div>
    </div>
  )
}

export default ChatbotSection
