# LegalEase India - Deployment Guide

## Local Deployment

### Prerequisites
- Python 3.8+
- pip
- Git

### Steps

1. **Clone repository**
   \`\`\`bash
   git clone <repository-url>
   cd legalease-india
   \`\`\`

2. **Install dependencies**
   \`\`\`bash
   pip install -r requirements.txt
   \`\`\`

3. **Run application**
   \`\`\`bash
   python run.py
   \`\`\`

4. **Access application**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:8000
   - API Docs: http://localhost:8000/docs

## Cloud Deployment

### Vercel (Frontend)

1. **Build frontend**
   \`\`\`bash
   cd frontend
   npm run build
   \`\`\`

2. **Deploy to Vercel**
   - Connect GitHub repository
   - Set build command: `npm run build`
   - Set output directory: `dist`

### Heroku (Backend)

1. **Create Procfile**
   \`\`\`
   web: uvicorn backend.main:app --host 0.0.0.0 --port $PORT
   \`\`\`

2. **Deploy**
   \`\`\`bash
   heroku create legalease-india
   git push heroku main
   \`\`\`

### AWS (Full Stack)

1. **EC2 Instance**
   - Launch Ubuntu 20.04 instance
   - Install Python 3.8+, Node.js

2. **Deploy Backend**
   \`\`\`bash
   git clone <repo>
   cd legalease-india
   pip install -r requirements.txt
   gunicorn backend.main:app
   \`\`\`

3. **Deploy Frontend**
   \`\`\`bash
   cd frontend
   npm install
   npm run build
   # Serve with nginx
   \`\`\`

## Environment Variables

Set these in your deployment platform:

\`\`\`
GOOGLE_GEMINI_API_KEY=your_key
NEWS_API_KEY=your_key
DEBUG=False
\`\`\`

## Monitoring

- Use application monitoring tools (New Relic, DataDog)
- Set up error tracking (Sentry)
- Monitor API performance
- Track user analytics

## Scaling

- Use load balancer for multiple backend instances
- Implement caching (Redis)
- Use CDN for static assets
- Database optimization for production

---

For more details, see README.md and SETUP.md
