"use client"

interface SidebarProps {
  activeTab: string
  setActiveTab: (tab: string) => void
}

export default function Sidebar({ activeTab, setActiveTab }: SidebarProps) {
  const tabs = [
    { id: "chat", label: "Ask AI", icon: "⚖️" },
    { id: "news", label: "News", icon: "📰" },
    { id: "resources", label: "Documents", icon: "📂" },
  ]

  return (
    <aside className="w-64 bg-card border-r border-border flex flex-col">
      {/* Logo */}
      <div className="p-6 border-b border-border">
        <div className="text-3xl font-bold text-primary">⚖️</div>
        <h2 className="text-lg font-bold mt-2">LegalEase</h2>
        <p className="text-xs text-muted-foreground">India Legal Hub</p>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-2">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
              activeTab === tab.id ? "bg-primary text-primary-foreground" : "text-foreground hover:bg-muted"
            }`}
          >
            <span className="text-xl">{tab.icon}</span>
            <span className="font-medium">{tab.label}</span>
          </button>
        ))}
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-border text-xs text-muted-foreground">
        <p>Empowering Indian citizens with legal knowledge</p>
      </div>
    </aside>
  )
}
