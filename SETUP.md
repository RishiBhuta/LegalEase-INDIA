# LegalEase India - Setup & Installation Guide

## Quick Start (One Command)

\`\`\`bash
python run.py
\`\`\`

This single command will:
1. Install all Python dependencies
2. Start the FastAPI backend on port 8000
3. Start the React frontend on port 3000
4. Open the application in your default browser

## Prerequisites

- **Python 3.8+** - Download from [python.org](https://www.python.org/downloads/)
- **pip** - Usually comes with Python
- **Node.js 14+** (optional, for frontend development) - Download from [nodejs.org](https://nodejs.org/)

## Installation Steps

### 1. Clone the Repository

\`\`\`bash
git clone <repository-url>
cd legalease-india
\`\`\`

### 2. Install Python Dependencies

\`\`\`bash
pip install -r requirements.txt
\`\`\`

### 3. (Optional) Set Up Environment Variables

Create a `.env` file in the root directory for enhanced features:

\`\`\`env
# Google Gemini API for better AI responses
GOOGLE_GEMINI_API_KEY=your_api_key_here

# NewsAPI for live legal news
NEWS_API_KEY=your_news_api_key_here
\`\`\`

### 4. Run the Application

\`\`\`bash
python run.py
\`\`\`

The application will automatically:
- Start the backend API on `http://localhost:8000`
- Start the frontend on `http://localhost:3000`
- Open your browser to the application

## Project Structure

\`\`\`
legalease-india/
├── backend/
│   ├── main.py                 # FastAPI application entry point
│   ├── config.py               # Configuration settings
│   ├── routes/
│   │   ├── chatbot.py         # AI chatbot endpoints
│   │   ├── news.py            # Legal news endpoints
│   │   └── documents.py       # Legal documents endpoints
│   └── utils/
│       └── ai_helper.py       # AI utility functions
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Sidebar.jsx
│   │   │   ├── Header.jsx
│   │   │   ├── ChatbotSection.jsx
│   │   │   ├── NewsSection.jsx
│   │   │   └── DocumentsSection.jsx
│   │   ├── utils/
│   │   │   └── api.js
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── styles/
│   │   ├── globals.css
│   │   └── theme.css
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
├── run.py                      # Unified run script
├── requirements.txt            # Python dependencies
├── README.md                   # Project documentation
└── SETUP.md                    # This file
\`\`\`

## Features

### 1. AI Chatbot (⚖️ Ask AI)
- Ask legal questions about Indian law
- Powered by Google Gemini API (with local fallback)
- Confidence scores for responses
- Source attribution

### 2. Legal News (📰 News)
- Latest legal news and court decisions
- Categorized by legal domain
- Direct links to full articles
- Real-time updates from NewsAPI

### 3. Legal Documents (📂 Documents)
- Comprehensive collection of Indian legal documents
- Organized by category
- Easy filtering and search
- Direct access to official documents

### 4. Dark/Light Mode
- Toggle between themes
- Persistent theme preference
- Smooth transitions

## API Endpoints

### Chatbot
- `POST /api/chatbot/ask` - Ask a legal question
- `GET /api/chatbot/topics` - Get available legal topics

### News
- `GET /api/news/latest` - Get latest legal news
- `GET /api/news/categories` - Get news categories
- `GET /api/news/search` - Search for legal news

### Documents
- `GET /api/documents/all` - Get all legal documents
- `GET /api/documents/category/{category}` - Get documents by category
- `GET /api/documents/categories` - Get available categories
- `GET /api/documents/search` - Search documents

## Configuration

### Environment Variables

Optional environment variables for enhanced features:

\`\`\`env
# AI Configuration
GOOGLE_GEMINI_API_KEY=your_gemini_api_key

# News Configuration
NEWS_API_KEY=your_newsapi_key

# Server Configuration
HOST=0.0.0.0
PORT=8000
DEBUG=True
\`\`\`

### Getting API Keys

#### Google Gemini API
1. Go to [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Create a new API key
3. Add to `.env` file as `GOOGLE_GEMINI_API_KEY`

#### NewsAPI
1. Go to [NewsAPI.org](https://newsapi.org/)
2. Sign up for a free account
3. Get your API key
4. Add to `.env` file as `NEWS_API_KEY`

## Development

### Backend Development

Run backend with auto-reload:

\`\`\`bash
python -m uvicorn backend.main:app --reload --host 0.0.0.0 --port 8000
\`\`\`

View API documentation:
- Swagger UI: `http://localhost:8000/docs`
- ReDoc: `http://localhost:8000/redoc`

### Frontend Development

\`\`\`bash
cd frontend
npm install
npm run dev
\`\`\`

### Building for Production

\`\`\`bash
cd frontend
npm run build
\`\`\`

## Troubleshooting

### Port Already in Use

If ports 3000 or 8000 are already in use:

1. **Find the process using the port:**
   \`\`\`bash
   # On Windows
   netstat -ano | findstr :8000
   
   # On macOS/Linux
   lsof -i :8000
   \`\`\`

2. **Kill the process or modify `run.py` to use different ports**

### API Connection Issues

1. Ensure both backend and frontend are running
2. Check browser console for errors (F12)
3. Verify CORS is enabled in backend
4. Check firewall settings

### Missing Dependencies

\`\`\`bash
pip install -r requirements.txt --upgrade
\`\`\`

### Frontend Not Loading

1. Clear browser cache (Ctrl+Shift+Delete)
2. Check if frontend server is running
3. Verify port 3000 is accessible

## Customization

### Adding New Legal Topics

Edit `backend/routes/chatbot.py` and add to `LEGAL_KNOWLEDGE_BASE`:

\`\`\`python
LEGAL_KNOWLEDGE_BASE = {
    "your_topic": "Your legal information here",
    ...
}
\`\`\`

### Changing Colors

Edit `frontend/styles/theme.css` and modify CSS variables:

\`\`\`css
:root {
  --primary-color: #your-color;
  --accent-color: #your-accent;
  ...
}
\`\`\`

### Adding New News Categories

Edit `backend/routes/news.py` and update the categorization logic in `fetch_news_from_api()`.

## Performance Tips

1. **Enable caching** for news and documents
2. **Use CDN** for static assets in production
3. **Optimize images** for faster loading
4. **Enable gzip compression** in FastAPI
5. **Use database** instead of in-memory storage for production

## Security Considerations

1. **Never commit API keys** to version control
2. **Use HTTPS** in production
3. **Implement rate limiting** for API endpoints
4. **Validate all user inputs** on backend
5. **Use CORS carefully** - restrict to known domains in production
6. **Implement authentication** for sensitive endpoints

## Deployment

### Deploy to Vercel (Frontend)

\`\`\`bash
cd frontend
npm run build
# Follow Vercel deployment instructions
\`\`\`

### Deploy to Heroku (Backend)

\`\`\`bash
# Create Procfile
echo "web: uvicorn backend.main:app --host 0.0.0.0 --port \$PORT" > Procfile

# Deploy
git push heroku main
\`\`\`

## Support & Contribution

- **Issues**: Report bugs on GitHub
- **Contributions**: Submit pull requests
- **Questions**: Open discussions on GitHub

## License

MIT License - Feel free to use for educational and commercial purposes.

---

**LegalEase India** - Empowering Indian Citizens with AI-Based Legal Knowledge
