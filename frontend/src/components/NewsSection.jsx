"use client"

import { useState, useEffect } from "react"
import "./NewsSection.css"

function NewsSection() {
  const [news, setNews] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    fetchNews()
  }, [])

  const fetchNews = async () => {
    try {
      setLoading(true)
      const response = await fetch("http://localhost:8000/api/news/latest?limit=10")
      if (response.ok) {
        const data = await response.json()
        setNews(data.articles)
      } else {
        throw new Error("Failed to fetch news")
      }
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="news-section">
      <div className="news-header">
        <h2>📰 Latest Legal News</h2>
        <p>Stay updated with the latest legal developments and court decisions in India</p>
      </div>

      {loading && (
        <div className="loading">
          <div className="spinner"></div>
          <p>Loading news...</p>
        </div>
      )}

      {error && (
        <div className="error-message">
          <p>Error: {error}</p>
          <button onClick={fetchNews}>Retry</button>
        </div>
      )}

      {!loading && !error && (
        <div className="news-grid">
          {news.map((article, index) => (
            <article key={index} className="news-card animate-slideInUp">
              {article.image && (
                <div className="news-image">
                  <img src={article.image || "/placeholder.svg"} alt={article.title} />
                </div>
              )}
              <div className="news-content">
                <div className="news-meta">
                  <span className="category">{article.category}</span>
                  <span className="source">{article.source}</span>
                </div>
                <h3>{article.title}</h3>
                <p>{article.description}</p>
                <div className="news-footer">
                  <span className="date">{new Date(article.published_at).toLocaleDateString()}</span>
                  <a href={article.url} target="_blank" rel="noopener noreferrer" className="read-more">
                    Read More →
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  )
}

export default NewsSection
