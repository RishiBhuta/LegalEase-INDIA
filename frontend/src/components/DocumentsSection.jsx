"use client"

import { useState, useEffect } from "react"
import "./DocumentsSection.css"

function DocumentsSection() {
  const [documents, setDocuments] = useState([])
  const [categories, setCategories] = useState([])
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchDocuments()
    fetchCategories()
  }, [])

  const fetchDocuments = async () => {
    try {
      setLoading(true)
      const response = await fetch("http://localhost:8000/api/documents/all")
      if (response.ok) {
        const data = await response.json()
        setDocuments(data.documents)
      }
    } catch (err) {
      console.error("Error fetching documents:", err)
    } finally {
      setLoading(false)
    }
  }

  const fetchCategories = async () => {
    try {
      const response = await fetch("http://localhost:8000/api/documents/categories")
      if (response.ok) {
        const data = await response.json()
        setCategories(data.categories)
      }
    } catch (err) {
      console.error("Error fetching categories:", err)
    }
  }

  const filteredDocuments =
    selectedCategory === "all" ? documents : documents.filter((doc) => doc.category === selectedCategory)

  return (
    <div className="documents-section">
      <div className="documents-header">
        <h2>📂 Legal Documents & Resources</h2>
        <p>Access important legal documents and resources for Indian law</p>
      </div>

      <div className="category-filter">
        <button
          className={`filter-btn ${selectedCategory === "all" ? "active" : ""}`}
          onClick={() => setSelectedCategory("all")}
        >
          All Documents
        </button>
        {categories.map((category) => (
          <button
            key={category}
            className={`filter-btn ${selectedCategory === category ? "active" : ""}`}
            onClick={() => setSelectedCategory(category)}
          >
            {category}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="loading">
          <div className="spinner"></div>
          <p>Loading documents...</p>
        </div>
      ) : (
        <div className="documents-grid">
          {filteredDocuments.map((doc, index) => (
            <div key={index} className="document-card animate-slideInUp">
              <div className="document-icon">📄</div>
              <h3>{doc.title}</h3>
              <p>{doc.description}</p>
              <div className="document-meta">
                <span className="doc-category">{doc.category}</span>
                <span className="doc-type">{doc.file_type}</span>
              </div>
              <a href={doc.url} target="_blank" rel="noopener noreferrer" className="doc-link">
                View Document →
              </a>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default DocumentsSection
