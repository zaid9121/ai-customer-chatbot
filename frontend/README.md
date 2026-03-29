# 🤖 AI Customer Support Chatbot

[![Demo](https://img.shields.io/badge/Live_Demo-Vercel-blue?style=for-the-badge&logo=vercel)](https://your-frontend.vercel.app)
[![Backend API](https://img.shields.io/badge/API-Backend-green?style=for-the-badge&logo=node.js)](https://your-backend.vercel.app/api/chat)
[![GitHub Stars](https://img.shields.io/github/stars/YOURUSERNAME/ai-customer-chatbot?style=social)](https://github.com/YOURUSERNAME/ai-customer-chatbot)

**Full-stack bilingual customer support chatbot** built with **React + Node.js**. Supports **English and Arabic** with smart responses for common customer queries.

## ✨ Features
- **Bilingual Support**: English + Arabic responses
- **Real-time Chat**: Instant messaging interface  
- **Responsive Design**: Works on Mobile + Desktop
- **Smart Responses**: 20+ scenarios (shipping, returns, hours, etc.)
- **Easy Setup**: `npm install && npm start`
- **Production Ready**: Vercel deployment

## 🚀 Quick Start

Open **two terminals**:

### Backend
```bash
cd backend
npm install
node server.js
```
**API ready:** `http://localhost:5000`

### Frontend
```bash
cd frontend
npm start
```
**Chat ready:** `http://localhost:3000`

## 📱 Test the Chatbot

"hello" → "Hello! How can I assist you? / مرحباً!"
"shipping" → "Free shipping over $100 / شحن مجاني"
"hours" → "Open 9AM-6PM daily / مفتوح 9-6 يومياً"
"طقس" → "Use AccuWeather app / استخدم AccuWeather"

## 🛠️ Tech Stack
Frontend: React 18 + CSS3 + Responsive Design
Backend: Node.js + Express + CORS middleware
Deployment: Vercel Serverless Functions

## 📂 Project Structure
ai-customer-chatbot/
├── backend/
│ ├── server.js # Bilingual API with 20+ smart responses
│ └── package.json
└── frontend/
├── src/
│ ├── App.js
│ ├── ChatApp.js
│ └── ChatApp.css
└── package.json

