"use client"

import { useState } from "react"

interface Resource {
  id: string
  title: string
  category: string
  description: string
  link: string
  icon: string
}

export default function ResourcesSection() {
  const [searchTerm, setSearchTerm] = useState("")

  const resources: Resource[] = [
    {
      id: "1",
      title: "Indian Constitution",
      category: "Constitutional Law",
      description: "The supreme law of India. Adopted on 26 January 1950.",
      link: "https://www.constitutionofindia.net/",
      icon: "📜",
    },
    {
      id: "2",
      title: "Indian Penal Code (IPC)",
      category: "Criminal Law",
      description: "Defines criminal offenses and punishments in India.",
      link: "https://www.indiacode.nic.in/",
      icon: "⚖️",
    },
    {
      id: "3",
      title: "Code of Civil Procedure",
      category: "Civil Law",
      description: "Governs civil litigation procedures in Indian courts.",
      link: "https://www.indiacode.nic.in/",
      icon: "📋",
    },
    {
      id: "4",
      title: "Hindu Marriage Act",
      category: "Marriage & Divorce",
      description: "Regulates marriage and divorce for Hindus, Buddhists, Sikhs, and Jains.",
      link: "https://www.indiacode.nic.in/",
      icon: "💍",
    },
    {
      id: "5",
      title: "Companies Act",
      category: "Business Law",
      description: "Regulates incorporation, management, and dissolution of companies.",
      link: "https://www.indiacode.nic.in/",
      icon: "🏢",
    },
    {
      id: "6",
      title: "Property Rights Act",
      category: "Property Law",
      description: "Defines and protects property rights in India.",
      link: "https://www.indiacode.nic.in/",
      icon: "🏠",
    },
    {
      id: "7",
      title: "Labor Laws",
      category: "Labor Law",
      description: "Protects workers rights and regulates employment.",
      link: "https://www.indiacode.nic.in/",
      icon: "👷",
    },
    {
      id: "8",
      title: "Consumer Protection Act",
      category: "Consumer Rights",
      description: "Protects consumer rights and interests.",
      link: "https://www.indiacode.nic.in/",
      icon: "🛡️",
    },
    {
      id: "9",
      title: "Environmental Protection Act",
      category: "Environmental Law",
      description: "Protects environment and natural resources.",
      link: "https://www.indiacode.nic.in/",
      icon: "🌱",
    },
    {
      id: "10",
      title: "Right to Information Act",
      category: "Constitutional Rights",
      description: "Provides citizens right to access government information.",
      link: "https://www.indiacode.nic.in/",
      icon: "📖",
    },
  ]

  const filteredResources = resources.filter(
    (resource) =>
      resource.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      resource.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
      resource.description.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const categories = Array.from(new Set(resources.map((r) => r.category)))

  return (
    <div className="flex flex-col h-full">
      {/* Search */}
      <div className="border-b border-border p-4 bg-card">
        <h2 className="text-lg font-bold mb-3">Legal Documents & Resources</h2>
        <input
          type="text"
          placeholder="Search documents, laws, acts..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full px-4 py-2 rounded-lg bg-input border border-border focus:outline-none focus:ring-2 focus:ring-accent"
        />
      </div>

      {/* Resources */}
      <div className="flex-1 overflow-auto p-4">
        {filteredResources.length === 0 ? (
          <div className="flex items-center justify-center h-full">
            <p className="text-muted-foreground">No resources found matching your search.</p>
          </div>
        ) : (
          <div className="space-y-3">
            {filteredResources.map((resource) => (
              <a
                key={resource.id}
                href={resource.link}
                target="_blank"
                rel="noopener noreferrer"
                className="block p-4 bg-card border border-border rounded-lg hover:shadow-lg hover:border-accent transition-all animate-slide-in"
              >
                <div className="flex items-start gap-3">
                  <span className="text-2xl">{resource.icon}</span>
                  <div className="flex-1">
                    <h3 className="font-bold text-foreground">{resource.title}</h3>
                    <p className="text-sm text-muted-foreground mb-2">{resource.description}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-xs bg-secondary text-secondary-foreground px-2 py-1 rounded">
                        {resource.category}
                      </span>
                      <span className="text-accent">→</span>
                    </div>
                  </div>
                </div>
              </a>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
