# NutriAI — AI Powered Nutrition Tracker & Mobile Label Scanner

An end-to-end AI-powered nutrition tracking system comprising:
1. **Backend API (`/backend`)**: Node.js + Express + MongoDB + Google Gemini AI vision & chat services.
2. **Web Dashboard (`/frontend`)**: React JS (Vite + Tailwind CSS) dashboard with real-time macro tracking, AI label OCR parser, food journal, and AI dietitian coach.
3. **Mobile App (`/mobile`)**: React Native (Expo) app for scanning food package labels using device camera/photos and logging nutrients to MongoDB.

---

## 🚀 Quick Start Guide

### 1. Start Backend Server
```bash
cd backend
npm install
node server.js
```
> Server runs on `http://localhost:5000` (operating with MongoDB database or automatic in-memory fallback).

---

### 2. Start Web Frontend
```bash
cd frontend
npm install
npm run dev
```
> Web dashboard opens at `http://localhost:3000`.

---

### 3. Start Mobile Scanner App
```bash
cd mobile
npm install
npm start
```
> Scan the QR code using Expo Go app on iOS or Android, or press `a` for Android emulator / `w` for web mode.

---

## 🌟 Key Features

- **AI Food & Label Vision Scanner**: Upload or capture food package nutrition facts. Gemini AI automatically extracts Calories, Protein, Carbs, Fats, Fiber, Sugar, and Serving sizes into structured data.
- **Interactive Daily Dashboard**: Visual macro breakdown progress bars, goal completion status, and real-time food journal timeline.
- **AI Nutrition Coach Chat**: Certified AI dietitian assistant answering questions on macro balancing, meal planning, and post-workout nutrition.
- **Cross-Platform Mobile App**: React Native Expo app specialized for mobile label scanning with camera support.
