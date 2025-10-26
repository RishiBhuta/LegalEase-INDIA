"use client"

import { useState, useEffect } from "react"
import Sidebar from "@/components/sidebar"
import ChatBot from "@/components/chatbot"
import NewsSection from "@/components/news-section"
import ResourcesSection from "@/components/resources-section"
import ThemeToggle from "@/components/theme-toggle"

export default function Home() {
  const [activeTab, setActiveTab] = useState("chat")
  const [isDark, setIsDark] = useState(false)

  useEffect(() => {
    // Check for saved theme preference or system preference
    const savedTheme = localStorage.getItem("theme")
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches
    const shouldBeDark = savedTheme ? savedTheme === "dark" : prefersDark

    setIsDark(shouldBeDark)
    if (shouldBeDark) {
      document.documentElement.classList.add("dark")
    } else {
      document.documentElement.classList.remove("dark")
    }
  }, [])

  const toggleTheme = () => {
    const newIsDark = !isDark
    setIsDark(newIsDark)
    localStorage.setItem("theme", newIsDark ? "dark" : "light")

    if (newIsDark) {
      document.documentElement.classList.add("dark")
    } else {
      document.documentElement.classList.remove("dark")
    }
  }

  return (
    <div className="flex h-screen bg-background text-foreground">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

      <main className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <div className="border-b border-border bg-card p-4 flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-primary">LegalEase India</h1>
            <p className="text-sm text-muted-foreground">AI-Powered Legal Awareness</p>
          </div>
          <ThemeToggle isDark={isDark} toggleTheme={toggleTheme} />
        </div>

        {/* Content Area */}
        <div className="flex-1 overflow-auto">
          {activeTab === "chat" && <ChatBot />}
          {activeTab === "news" && <NewsSection />}
          {activeTab === "resources" && <ResourcesSection />}
        </div>
      </main>
    </div>
  )
}
