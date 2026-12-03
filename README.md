# COPYCRAFT AI

**Tagline:** *Your Business. Your Voice. Your Website.*

CopyCraft AI is a production-quality AI website copywriting SaaS application built with React, TypeScript, Tailwind CSS, Framer Motion, React Three Fiber, and Google Gemini AI.

## Problem Statement
Small businesses, local service providers, and startups often struggle to write clear, persuasive, and conversion-ready website copy. Generic AI chat tools produce repetitive fluff or fabricate unsupported claims.

## Objectives
- Transform raw business details into structured, website-ready copy (Homepage, About, Services, Why Choose Us, CTA).
- Ground every generated section in actual supplied business strengths without inventing awards or statistics.
- Provide an interactive 3D SaaS experience with live editing, section regeneration, and instant export.

## Technology Stack
- **Frontend:** React, TypeScript, Vite, Tailwind CSS
- **3D & Animation:** Three.js, React Three Fiber, Drei, Framer Motion
- **Icons:** Lucide React
- **AI & Backend:** Google Gemini API (`@google/genai`) via Vite server middleware (dev) & Vercel Edge Function (`api/generate.ts`)

## Main Features
- Interactive 3D Hero with translucent glass sphere, orbital rings, particles, and WebGL fallback
- Two-column AI Copy Generator Dashboard with 10 business categories & 6 writing tones
- Live section editor with character count, one-click regeneration, Copy All, and `.txt` export
- Reusable Prompt Library with copyable templates and example outputs
- Dark/Light mode toggle & local generation history

## Installation & Setup
```bash
npm install
cp .env.example .env
# Add your GEMINI_API_KEY to .env
npm run dev
```

## Deployment (Vercel)
1. Push the repository to GitHub (`.env` is gitignored).
2. Import the project in Vercel.
3. Add `GEMINI_API_KEY` in Vercel Project Settings -> Environment Variables.
4. Deploy. `api/generate.ts` will automatically handle `/api/generate` requests.
