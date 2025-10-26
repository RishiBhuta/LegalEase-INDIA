# LegalEase India - AI-Powered Legal Awareness Platform

A unified full-stack application combining FastAPI backend and React frontend to provide AI-powered legal assistance and live legal news for Indian citizens.

## Features

- **AI Chatbot**: Ask legal questions about Indian law with AI-powered responses
- **Live Legal News**: Stay updated with latest legal developments and court decisions
- **Legal Documents**: Access important legal documents and resources
- **Dark/Light Mode**: Toggle between themes for comfortable viewing
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **Modern UI**: Beautiful, professional interface with smooth animations

## Tech Stack

- **Backend**: FastAPI, Python
- **Frontend**: React, JavaScript
- **Styling**: CSS with CSS Variables
- **AI**: Google Gemini API (with local fallback)
- **News**: NewsAPI integration

## Installation & Setup

### Prerequisites
- Python 3.8+
- Node.js 14+ (for frontend development)
- pip (Python package manager)

### Quick Start

1. **Clone the repository**
\`\`\`bash
git clone <repository-url>
cd legalease-india
\`\`\`

2. **Install Python dependencies**
\`\`\`bash
pip install -r requirements.txt
\`\`\`

3. **Set up environment variables** (optional)
\`\`\`bash
# Create a .env file in the root directory
GOOGLE_GEMINI_API_KEY=your_api_key_here
NEWS_API_KEY=your_news_api_key_here
\`\`\`

4. **Run the application**
\`\`\`bash
python run.py
\`\`\`

The application will start on:
- Frontend: http://localhost:3000
- Backend API: http://localhost:8000
- API Documentation: http://localhost:8000/docs

## Project Structure

\`\`\`
legalease-india/
├── backend/
│   ├── main.py                 # FastAPI application
│   ├── routes/
│   │   ├── chatbot.py         # AI chatbot endpoints
│   │   ├── news.py            # News endpoints
│   │   └── documents.py       # Documents endpoints
│   └── utils/
│       └── ai_helper.py       # AI utilities
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Sidebar.jsx
│   │   │   ├── Header.jsx
│   │   │   ├── ChatbotSection.jsx
│   │   │   ├── NewsSection.jsx
│   │   │   └── DocumentsSection.jsx
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── styles/
│   │   └── globals.css
│   └── index.html
├── run.py                      # Unified run script
└── requirements.txt            # Python dependencies
\`\`\`

## API Endpoints

### Chatbot
- `POST /api/chatbot/ask` - Ask a legal question
- `GET /api/chatbot/topics` - Get available legal topics

### News
- `GET /api/news/latest` - Get latest legal news
- `GET /api/news/categories` - Get news categories

### Documents
- `GET /api/documents/all` - Get all legal documents
- `GET /api/documents/category/{category}` - Get documents by category
- `GET /api/documents/categories` - Get available categories

## Configuration

### Environment Variables

Optional environment variables for enhanced features:

\`\`\`
GOOGLE_GEMINI_API_KEY=your_gemini_api_key
NEWS_API_KEY=your_newsapi_key
\`\`\`

If not set, the application will use mock data and local knowledge base.

## Development

### Backend Development
\`\`\`bash
# Run backend with auto-reload
python -m uvicorn backend.main:app --reload
\`\`\`

### Frontend Development
\`\`\`bash
cd frontend
npm install
npm run dev
\`\`\`

## Features in Detail

### AI Chatbot
- Powered by Google Gemini API (with local fallback)
- Specializes in Indian law questions
- Provides confidence scores for responses
- Shows source of information

### Legal News
- Fetches latest legal news from NewsAPI
- Categorized by legal domain
- Includes publication date and source
- Direct links to full articles

### Legal Documents
- Comprehensive collection of Indian legal documents
- Organized by category
- Easy filtering and search
- Direct access to document resources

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
Edit `frontend/styles/globals.css` and modify CSS variables:

\`\`\`css
:root {
  --color-primary: #your-color;
  --color-accent: #your-accent;
  ...
}
\`\`\`

## Troubleshooting

### Port Already in Use
If ports 3000 or 8000 are already in use, modify `run.py` to use different ports.

### API Connection Issues
Ensure both backend and frontend are running and check browser console for errors.

### Missing Dependencies
Run `pip install -r requirements.txt` to install all required packages.

## Future Enhancements

- User authentication and profiles
- Saved queries and bookmarks
- Advanced search functionality
- Multi-language support
- Mobile app version
- Integration with legal databases
- Case law search
- Legal consultation booking

## License

MIT License - feel free to use this project for educational and commercial purposes.

## Support

For issues and questions, please open an issue on the repository.

## Contributing

Contributions are welcome! Please feel free to submit pull requests.

---

**LegalEase India** - Empowering Indian Citizens with AI-Based Legal Knowledge
