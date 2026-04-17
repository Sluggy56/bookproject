# 🚀 Production-Level Document Intelligence Platform

## Features
- Streaming AI (ChatGPT-style)
- RAG-ready backend
- Clean API structure
- Deployable on Render + Vercel

## Deployment

### Backend (Render)
1. Create new Web Service
2. Connect repo
3. Build: pip install -r requirements.txt
4. Start: gunicorn config.wsgi

### Frontend (Vercel)
1. Import repo
2. Set root = frontend
3. Deploy

## API
POST /api/ask-stream/

## Demo Questions
- What is this book about?
- Recommend similar books

## Screenshots
(Add UI images)
