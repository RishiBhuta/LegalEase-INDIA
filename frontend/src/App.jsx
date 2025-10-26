"use client"

import { useState, useEffect } from "react"
import Sidebar from "./components/Sidebar"
import Header from "./components/Header"
import ChatbotSection from "./components/ChatbotSection"
import NewsSection from "./components/NewsSection"
import DocumentsSection from "./components/DocumentsSection"
import "./App.css"

function App() {
  const [currentPage, setCurrentPage] = useState("chatbot")
  const [isDarkMode, setIsDarkMode] = useState(false)
  const [sidebarOpen, setSidebarOpen] = useState(true)

  useEffect(() => {
    // Check for saved theme preference
    const savedTheme = localStorage.getItem("theme")
    if (savedTheme === "dark") {
      setIsDarkMode(true)
      document.documentElement.setAttribute("data-theme", "dark")
    }
  }, [])

  const toggleTheme = () => {
    const newTheme = !isDarkMode
    setIsDarkMode(newTheme)
    document.documentElement.setAttribute("data-theme", newTheme ? "dark" : "light")
    localStorage.setItem("theme", newTheme ? "dark" : "light")
  }

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen)
  }

  return (
    <div className="app-container">
      <Sidebar currentPage={currentPage} onPageChange={setCurrentPage} isOpen={sidebarOpen} />
      <div className="main-content">
        <Header isDarkMode={isDarkMode} onThemeToggle={toggleTheme} onMenuToggle={toggleSidebar} />
        <div className="content-area">
          {currentPage === "chatbot" && <ChatbotSection />}
          {currentPage === "news" && <NewsSection />}
          {currentPage === "documents" && <DocumentsSection />}
        </div>
      </div>
    </div>
  )
}

export default App
