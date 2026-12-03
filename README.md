# COPYCRAFT AI

**Tagline:** *Your Business. Your Voice. Your Website.*

**Live App:** [https://future-pe-01-sepia.vercel.app](https://future-pe-01-sepia.vercel.app)

CopyCraft AI is a production-quality AI website copywriting SaaS application built with React, TypeScript, Tailwind CSS, Framer Motion, React Three Fiber, and Google Gemini AI.

## Problem Statement
Small businesses, local service providers, and startups often struggle to write clear, persuasive, and conversion-ready website copy. Generic AI chat tools produce repetitive fluff or fabricate unsupported claims.

## Objectives
- Transform raw business details into structured, website-ready copy (Homepage, About, Services, Why Choose Us, CTA).
- Ground every generated section in actual supplied business strengths without inventing awards, certifications, or statistics.
- Provide an interactive 3D SaaS experience with live editing, section regeneration, and instant export.

## Technology Stack
- **Frontend:** React, TypeScript, Vite, Tailwind CSS v4
- **3D & Animation:** Three.js, React Three Fiber, Drei, Framer Motion
- **Icons:** Lucide React
- **AI & Backend:** Google Gemini API (`@google/genai`, `gemini-3.5-flash-lite`) via Vite server middleware (dev) & Vercel Node.js Serverless Functions (`api/generate.ts`, `api/contact.ts`, `api/admin-enquiries.ts`, `api/health.ts`)
- **Database & Email (Optional):** Supabase (`contact_enquiries` with Row Level Security) & Resend

## Main Features
- Interactive 3D Hero with translucent glass sphere, orbital rings, particles, and WebGL fallback
- Two-column AI Copy Generator Dashboard with 10 business categories (Salon, Cafe, Restaurant, Healthcare Clinic, Digital Marketing Agency, Fitness Centre, Automobile Service Centre, Retail Store, Educational Institute, Other) & 6 writing tones (Friendly, Professional, Confident, Elegant, Conversational, Persuasive)
- Live section editor with character count, one-click regeneration, Copy All, and `.txt` export
- Reusable Prompt Library (`/prompts`) with copyable templates and example outputs
- Dark/Light mode toggle with `localStorage` persistence & system-preference detection
- Full Contact Us system (`/contact`) and Admin Enquiry Portal (`/admin`)

## AI Prompt Engineering Approach
CopyCraft AI uses a modular, 6-part structured prompt system in `src/prompts/` (detailed in [docs/prompt-logic.md](docs/prompt-logic.md)):
1. **Business Analysis (`business.ts`)** — Extracts positioning, target audience, customer needs, and differentiators strictly from supplied details.
2. **Homepage (`homepage.ts`)** — Generates headline, subheading, introduction, value proposition, 3–5 benefits, and primary CTA.
3. **Services (`services.ts`)** — Maps each service to a customer problem, tangible benefit, and supporting CTA.
4. **Why Choose Us (`tone.ts`)** — Builds trust using supplied business strengths without fabricating awards or stats.
5. **CTA Generator (`cta.ts`)** — Produces Contact, Booking, Enquiry, Location-based, and Offer-based CTAs.
6. **Tone Adaptation (`tone.ts`)** — Adapts copy across all 6 brand voices.

## Sample Outputs
See [docs/sample-outputs.md](docs/sample-outputs.md) for complete generated website copy examples across **Salon**, **Cafe**, **Healthcare Clinic**, and **Digital Marketing Agency** businesses.

## Installation & Setup
```bash
npm install
cp .env.example .env
# Add your GEMINI_API_KEY to .env
npm run dev
```

## Environment Variables
See [.env.example](.env.example):
- `GEMINI_API_KEY` *(Required for AI Copy Generator)*
- `SUPABASE_URL`, `SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY` *(Optional, for Contact Enquiries & `/admin`)*
- `RESEND_API_KEY`, `ADMIN_EMAIL` *(Optional, for Contact Form email notifications)*
- `ADMIN_SECRET` *(Required for `/admin`)*

## Testing
```bash
npm run build
```
See [docs/testing-report.md](docs/testing-report.md) for verification results.

## Deployment (Vercel)
1. Push the repository to GitHub (`.env` is gitignored).
2. Import the project in Vercel (auto-configured via `vercel.json`).
3. Add `GEMINI_API_KEY` (and optional Supabase/Resend keys) in Vercel Project Settings → Environment Variables.
4. Deploy and verify via `/api/health`.
