"use client"
import "./Sidebar.css"

function Sidebar({ currentPage, onPageChange, isOpen }) {
  const menuItems = [
    { id: "chatbot", label: "Ask AI", icon: "⚖️" },
    { id: "news", label: "News", icon: "📰" },
    { id: "documents", label: "Documents", icon: "📂" },
  ]

  return (
    <aside className={`sidebar ${isOpen ? "open" : "closed"}`}>
      <div className="sidebar-header">
        <div className="logo">
          <span className="logo-icon">⚖️</span>
          <span className="logo-text">LegalEase</span>
        </div>
      </div>

      <nav className="sidebar-nav">
        {menuItems.map((item) => (
          <button
            key={item.id}
            className={`nav-item ${currentPage === item.id ? "active" : ""}`}
            onClick={() => onPageChange(item.id)}
          >
            <span className="nav-icon">{item.icon}</span>
            <span className="nav-label">{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="sidebar-footer">
        <p className="footer-text">LegalEase India</p>
        <p className="footer-subtext">AI-Powered Legal Awareness</p>
      </div>
    </aside>
  )
}

export default Sidebar
