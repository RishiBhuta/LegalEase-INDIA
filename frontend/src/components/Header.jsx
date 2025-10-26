"use client"
import "./Header.css"

function Header({ isDarkMode, onThemeToggle, onMenuToggle }) {
  return (
    <header className="header">
      <div className="header-left">
        <button className="menu-toggle" onClick={onMenuToggle}>
          ☰
        </button>
        <h1 className="header-title">LegalEase India</h1>
      </div>

      <div className="header-right">
        <button className="theme-toggle" onClick={onThemeToggle} title={isDarkMode ? "Light Mode" : "Dark Mode"}>
          {isDarkMode ? "☀️" : "🌙"}
        </button>
      </div>
    </header>
  )
}

export default Header
