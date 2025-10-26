#!/usr/bin/env python3
"""
LegalEase India - Unified Full-Stack Application
Runs FastAPI backend and React frontend together
"""

import os
import sys
import subprocess
import time
import webbrowser
from pathlib import Path

def run_app():
    """Start both backend and frontend"""
    print("=" * 60)
    print("🏛️  LegalEase India - Legal Awareness Platform")
    print("=" * 60)
    
    # Get the project root
    project_root = Path(__file__).parent
    
    # Start FastAPI backend
    print("\n📡 Starting FastAPI backend...")
    backend_process = subprocess.Popen(
        [sys.executable, "-m", "uvicorn", "backend.main:app", "--reload", "--host", "0.0.0.0", "--port", "8000"],
        cwd=project_root,
        stdout=subprocess.PIPE,
        stderr=subprocess.PIPE
    )
    
    # Wait for backend to start
    time.sleep(3)
    
    # Start React frontend (development server)
    print("⚛️  Starting React frontend...")
    frontend_process = subprocess.Popen(
        [sys.executable, "-m", "http.server", "3000", "--directory", str(project_root / "frontend" / "dist")],
        cwd=project_root / "frontend",
        stdout=subprocess.PIPE,
        stderr=subprocess.PIPE
    )
    
    # Wait for frontend to start
    time.sleep(2)
    
    print("\n✅ LegalEase India is running!")
    print("🌐 Frontend: http://localhost:3000")
    print("📡 Backend API: http://localhost:8000")
    print("📚 API Docs: http://localhost:8000/docs")
    print("\nPress Ctrl+C to stop the application\n")
    
    # Open browser
    try:
        webbrowser.open("http://localhost:3000")
    except:
        pass
    
    try:
        # Keep processes running
        backend_process.wait()
        frontend_process.wait()
    except KeyboardInterrupt:
        print("\n\n🛑 Shutting down LegalEase India...")
        backend_process.terminate()
        frontend_process.terminate()
        backend_process.wait()
        frontend_process.wait()
        print("✅ Application stopped")
        sys.exit(0)

if __name__ == "__main__":
    run_app()
