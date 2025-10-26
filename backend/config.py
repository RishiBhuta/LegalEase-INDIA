"""
Configuration for LegalEase India
"""

import os
from dotenv import load_dotenv

load_dotenv()

# API Keys
GOOGLE_GEMINI_API_KEY = os.getenv("GOOGLE_GEMINI_API_KEY", "")
NEWS_API_KEY = os.getenv("NEWS_API_KEY", "")

# Server Configuration
HOST = "0.0.0.0"
PORT = 8000
DEBUG = True

# CORS Configuration
ALLOWED_ORIGINS = [
    "http://localhost:3000",
    "http://localhost:8000",
    "http://127.0.0.1:3000",
    "http://127.0.0.1:8000",
]
