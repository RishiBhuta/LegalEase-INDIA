/**
 * API utility functions for LegalEase India
 */

const API_BASE_URL = "http://localhost:8000/api"

export const api = {
  // Chatbot endpoints
  async askQuestion(message, context = "Indian law") {
    const response = await fetch(`${API_BASE_URL}/chatbot/ask`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message, context }),
    })
    if (!response.ok) throw new Error("Failed to get response")
    return response.json()
  },

  async getLegalTopics() {
    const response = await fetch(`${API_BASE_URL}/chatbot/topics`)
    if (!response.ok) throw new Error("Failed to fetch topics")
    return response.json()
  },

  // News endpoints
  async getLatestNews(limit = 10) {
    const response = await fetch(`${API_BASE_URL}/news/latest?limit=${limit}`)
    if (!response.ok) throw new Error("Failed to fetch news")
    return response.json()
  },

  async getNewsCategories() {
    const response = await fetch(`${API_BASE_URL}/news/categories`)
    if (!response.ok) throw new Error("Failed to fetch categories")
    return response.json()
  },

  // Documents endpoints
  async getAllDocuments() {
    const response = await fetch(`${API_BASE_URL}/documents/all`)
    if (!response.ok) throw new Error("Failed to fetch documents")
    return response.json()
  },

  async getDocumentsByCategory(category) {
    const response = await fetch(`${API_BASE_URL}/documents/category/${category}`)
    if (!response.ok) throw new Error("Failed to fetch documents")
    return response.json()
  },

  async getDocumentCategories() {
    const response = await fetch(`${API_BASE_URL}/documents/categories`)
    if (!response.ok) throw new Error("Failed to fetch categories")
    return response.json()
  },
}
