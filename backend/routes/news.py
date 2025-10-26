"""
Legal news route
Fetches latest legal news from NewsAPI
"""

from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from typing import List, Optional
import os
import httpx
from datetime import datetime, timedelta

router = APIRouter()

class NewsArticle(BaseModel):
    """News article model"""
    title: str
    description: Optional[str] = None
    url: str
    image: Optional[str] = None
    source: str
    published_at: str
    category: str

class NewsResponse(BaseModel):
    """News response model"""
    articles: List[NewsArticle]
    total: int

# Enhanced mock news data for fallback
MOCK_NEWS = [
    {
        "title": "Supreme Court Upholds Right to Privacy in Digital Age",
        "description": "The Supreme Court of India has reaffirmed the fundamental right to privacy as a constitutional right, extending protections to digital communications and personal data.",
        "url": "https://example.com/news/privacy",
        "image": "https://via.placeholder.com/400x300?text=Privacy+Rights",
        "source": "Legal Times India",
        "published_at": "2025-10-20T10:30:00Z",
        "category": "Constitutional Law"
    },
    {
        "title": "New Labor Code Implementation Guidelines Released",
        "description": "The Ministry of Labour has released comprehensive guidelines for the implementation of the new labor codes, consolidating four major labor laws into one unified framework.",
        "url": "https://example.com/news/labor",
        "image": "https://via.placeholder.com/400x300?text=Labor+Code",
        "source": "Business Law Journal",
        "published_at": "2025-10-19T14:15:00Z",
        "category": "Labor Law"
    },
    {
        "title": "Landmark Judgment on Digital Privacy and Data Protection",
        "description": "Court rules on data protection and digital privacy rights in the age of technology, establishing new precedents for personal data handling.",
        "url": "https://example.com/news/digital",
        "image": "https://via.placeholder.com/400x300?text=Digital+Privacy",
        "source": "Tech Law Review",
        "published_at": "2025-10-18T09:45:00Z",
        "category": "Cyber Law"
    },
    {
        "title": "Amendment to Property Rights Act Strengthens Protections",
        "description": "Parliament passes amendments to strengthen property rights and reduce disputes, introducing new mechanisms for dispute resolution.",
        "url": "https://example.com/news/property",
        "image": "https://via.placeholder.com/400x300?text=Property+Rights",
        "source": "Property Law Digest",
        "published_at": "2025-10-17T16:20:00Z",
        "category": "Property Law"
    },
    {
        "title": "High Court Clarifies GST Compliance Requirements",
        "description": "High Court issues clarification on GST compliance requirements for small businesses, providing relief to many traders.",
        "url": "https://example.com/news/gst",
        "image": "https://via.placeholder.com/400x300?text=GST+Compliance",
        "source": "Tax Law Today",
        "published_at": "2025-10-16T11:00:00Z",
        "category": "Tax Law"
    },
    {
        "title": "New Guidelines for Online Dispute Resolution",
        "description": "Supreme Court approves new guidelines for online dispute resolution, making legal proceedings more accessible to common citizens.",
        "url": "https://example.com/news/odr",
        "image": "https://via.placeholder.com/400x300?text=Online+Dispute",
        "source": "Legal Innovation Hub",
        "published_at": "2025-10-15T13:30:00Z",
        "category": "Procedural Law"
    },
    {
        "title": "Environmental Court Imposes Strict Penalties",
        "description": "National Green Tribunal imposes strict penalties on industrial polluters, marking a strong stance on environmental protection.",
        "url": "https://example.com/news/environment",
        "image": "https://via.placeholder.com/400x300?text=Environmental+Law",
        "source": "Green Law Journal",
        "published_at": "2025-10-14T15:45:00Z",
        "category": "Environmental Law"
    },
    {
        "title": "Consumer Protection Act Amendments Benefit Buyers",
        "description": "New amendments to Consumer Protection Act provide stronger protections for online shoppers and e-commerce consumers.",
        "url": "https://example.com/news/consumer",
        "image": "https://via.placeholder.com/400x300?text=Consumer+Protection",
        "source": "Consumer Rights Forum",
        "published_at": "2025-10-13T10:15:00Z",
        "category": "Consumer Law"
    },
    {
        "title": "Intellectual Property Rights: New Patent Guidelines",
        "description": "Patent Office releases new guidelines for faster patent processing, encouraging innovation and entrepreneurship.",
        "url": "https://example.com/news/patent",
        "image": "https://via.placeholder.com/400x300?text=Patent+Rights",
        "source": "IP Law Quarterly",
        "published_at": "2025-10-12T12:00:00Z",
        "category": "Intellectual Property"
    },
    {
        "title": "Criminal Law Reform: Bail Provisions Liberalized",
        "description": "Supreme Court liberalizes bail provisions for non-violent offenses, reducing jail overcrowding and ensuring fair treatment.",
        "url": "https://example.com/news/bail",
        "image": "https://via.placeholder.com/400x300?text=Criminal+Law",
        "source": "Criminal Justice Review",
        "published_at": "2025-10-11T14:30:00Z",
        "category": "Criminal Law"
    },
]

async def fetch_news_from_api() -> List[NewsArticle]:
    """Fetch news from NewsAPI"""
    api_key = os.getenv("NEWS_API_KEY")
    
    if not api_key:
        return [NewsArticle(**article) for article in MOCK_NEWS]
    
    try:
        async with httpx.AsyncClient(timeout=10.0) as client:
            response = await client.get(
                "https://newsapi.org/v2/everything",
                params={
                    "q": "Indian law OR legal news OR Supreme Court India OR High Court",
                    "sortBy": "publishedAt",
                    "language": "en",
                    "apiKey": api_key,
                    "pageSize": 15
                }
            )
            
            if response.status_code == 200:
                data = response.json()
                articles = []
                
                for article in data.get("articles", []):
                    # Categorize based on keywords
                    title_lower = article.get("title", "").lower()
                    category = "Legal News"
                    
                    if "labor" in title_lower or "employment" in title_lower:
                        category = "Labor Law"
                    elif "property" in title_lower or "real estate" in title_lower:
                        category = "Property Law"
                    elif "criminal" in title_lower or "crime" in title_lower:
                        category = "Criminal Law"
                    elif "family" in title_lower or "marriage" in title_lower:
                        category = "Family Law"
                    elif "tax" in title_lower or "gst" in title_lower:
                        category = "Tax Law"
                    elif "environment" in title_lower or "pollution" in title_lower:
                        category = "Environmental Law"
                    elif "consumer" in title_lower:
                        category = "Consumer Law"
                    elif "patent" in title_lower or "intellectual" in title_lower:
                        category = "Intellectual Property"
                    elif "cyber" in title_lower or "digital" in title_lower:
                        category = "Cyber Law"
                    elif "constitution" in title_lower or "fundamental" in title_lower:
                        category = "Constitutional Law"
                    
                    articles.append(NewsArticle(
                        title=article.get("title", ""),
                        description=article.get("description", ""),
                        url=article.get("url", ""),
                        image=article.get("urlToImage", ""),
                        source=article.get("source", {}).get("name", "Unknown"),
                        published_at=article.get("publishedAt", ""),
                        category=category
                    ))
                
                return articles
    except Exception as e:
        print(f"Error fetching news: {e}")
    
    # Fallback to mock data
    return [NewsArticle(**article) for article in MOCK_NEWS]

@router.get("/latest", response_model=NewsResponse)
async def get_latest_news(limit: int = 10):
    """Get latest legal news"""
    articles = await fetch_news_from_api()
    return NewsResponse(
        articles=articles[:limit],
        total=len(articles)
    )

@router.get("/categories")
async def get_news_categories():
    """Get available news categories"""
    return {
        "categories": [
            "Constitutional Law",
            "Criminal Law",
            "Civil Law",
            "Labor Law",
            "Property Law",
            "Family Law",
            "Cyber Law",
            "Corporate Law",
            "Tax Law",
            "Environmental Law",
            "Consumer Law",
            "Intellectual Property",
            "Procedural Law"
        ]
    }

@router.get("/search")
async def search_news(query: str, limit: int = 10):
    """Search for legal news"""
    articles = await fetch_news_from_api()
    query_lower = query.lower()
    
    filtered = [
        article for article in articles
        if query_lower in article.title.lower() or 
           query_lower in (article.description or "").lower()
    ]
    
    return NewsResponse(
        articles=filtered[:limit],
        total=len(filtered)
    )
