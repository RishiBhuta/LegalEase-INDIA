import { NextResponse } from "next/server"

const NEWS_API_KEY = process.env.NEWS_API_KEY?.trim()

export async function GET() {
  try {
    if (NEWS_API_KEY && NEWS_API_KEY.length > 10 && NEWS_API_KEY !== "legalnews") {
      const searchQueries = [
        "Indian law Supreme Court",
        "Indian legislation criminal law",
        "Indian consumer rights",
        "Indian business law",
        "Indian property law",
      ]

      const allArticles = []

      for (const query of searchQueries) {
        try {
          const url = `https://newsapi.org/v2/everything?q=${encodeURIComponent(query)}&sortBy=publishedAt&language=en&pageSize=5&apiKey=${NEWS_API_KEY}`

          const response = await fetch(url)

          if (!response.ok) {
            continue
          }

          const data = await response.json()
          if (data.articles) {
            allArticles.push(...data.articles)
          }
        } catch (error) {
          // Silently continue on error
          continue
        }
      }

      const formattedArticles = allArticles.slice(0, 12).map((article: any, index: number) => ({
        id: `${index}-${Date.now()}`,
        title: article.title,
        description: article.description || article.content?.substring(0, 150),
        source: article.source?.name || "News Source",
        url: article.url,
        image: article.urlToImage,
        publishedAt: article.publishedAt,
        category: categorizeArticle(article.title + " " + (article.description || "")),
      }))

      if (formattedArticles.length > 0) {
        return NextResponse.json({ articles: formattedArticles })
      }
    }

    // Fallback to mock data if API key not configured or no results
    console.log("[v0] Using mock news data (configure NEWS_API_KEY for real news)")
    const mockNews = [
      {
        id: "1",
        title: "Supreme Court Upholds Right to Privacy",
        description:
          "The Supreme Court of India has reaffirmed the fundamental right to privacy as a constitutional right.",
        source: "Legal Times",
        url: "https://www.thehindu.com/news/national/",
        category: "supreme-court",
        publishedAt: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(),
      },
      {
        id: "2",
        title: "New Labor Code Implementation",
        description:
          "The government announces implementation of new labor codes affecting minimum wages and working conditions.",
        source: "Business Law Today",
        url: "https://www.business-standard.com/",
        category: "legislation",
        publishedAt: new Date(Date.now() - 1000 * 60 * 60 * 4).toISOString(),
      },
      {
        id: "3",
        title: "Criminal Law Amendment Passed",
        description: "Parliament passes amendments to strengthen provisions against cybercrime and online harassment.",
        source: "Legal News India",
        url: "https://www.livelaw.in/",
        category: "criminal",
        publishedAt: new Date(Date.now() - 1000 * 60 * 60 * 6).toISOString(),
      },
      {
        id: "4",
        title: "Consumer Protection Case Verdict",
        description: "National Consumer Commission orders compensation for defective product case.",
        source: "Consumer Rights Weekly",
        url: "https://www.consumercomplaints.in/",
        category: "civil",
        publishedAt: new Date(Date.now() - 1000 * 60 * 60 * 8).toISOString(),
      },
      {
        id: "5",
        title: "Business Law Updates for Startups",
        description: "New guidelines released for startup registration and compliance requirements.",
        source: "Startup Legal Hub",
        url: "https://www.startupindia.gov.in/",
        category: "business",
        publishedAt: new Date(Date.now() - 1000 * 60 * 60 * 10).toISOString(),
      },
      {
        id: "6",
        title: "Property Rights Protection Initiative",
        description: "Government launches initiative to protect property rights and streamline land registration.",
        source: "Property Law Digest",
        url: "https://www.indiafilings.com/",
        category: "civil",
        publishedAt: new Date(Date.now() - 1000 * 60 * 60 * 12).toISOString(),
      },
    ]

    return NextResponse.json({ articles: mockNews })
  } catch (error) {
    console.error("[v0] News API error:", error)
    return NextResponse.json({ error: "Failed to fetch news", articles: [] }, { status: 200 })
  }
}

function categorizeArticle(text: string): string {
  const lowerText = text.toLowerCase()

  if (lowerText.includes("supreme court")) return "supreme-court"
  if (lowerText.includes("legislation") || lowerText.includes("parliament") || lowerText.includes("bill"))
    return "legislation"
  if (lowerText.includes("criminal") || lowerText.includes("crime") || lowerText.includes("police")) return "criminal"
  if (lowerText.includes("consumer") || lowerText.includes("civil") || lowerText.includes("rights")) return "civil"
  if (lowerText.includes("business") || lowerText.includes("company") || lowerText.includes("corporate"))
    return "business"

  return "civil"
}
