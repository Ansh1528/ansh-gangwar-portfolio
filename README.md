# Ansh Gangwar — Data Analyst Portfolio

A modern, interactive 3D Data Analyst portfolio built with React, TypeScript, Vite, Tailwind CSS, React Three Fiber, Framer Motion, GSAP, Recharts, and EmailJS.

## Tech Stack

- **Framework:** React 19 + TypeScript + Vite
- **Styling:** Tailwind CSS v4 (dark mode default + light theme toggle)
- **3D Graphics:** Three.js + React Three Fiber + Drei (lazy-loaded with WebGL fallbacks)
- **Motion:** Framer Motion + GSAP ScrollTrigger (`prefers-reduced-motion` aware)
- **Data Visualization:** Recharts (interactive synthetic BI dashboard)
- **Icons:** Lucide React + custom technology SVG marks
- **Contact:** EmailJS (`@emailjs/browser`) with anti-spam honeypot & `mailto:` fallback
- **Deployment:** Vercel-ready (`vercel.json`)

## Project Structure

```text
├── public/
│   ├── images/             # Place headshot (ansh-headshot.jpg) and project screenshots
│   ├── certificates/       # Place verified certificate images
│   ├── resume/             # Place resume PDF at Ansh-Gangwar-Resume.pdf
│   ├── models/             # Optional GLTF/GLB assets
│   ├── favicon.svg
│   ├── robots.txt
│   └── sitemap.xml
├── src/
│   ├── components/
│   │   ├── animations/
│   │   ├── charts/
│   │   ├── layout/
│   │   ├── three/
│   │   └── ui/
│   ├── data/               # Centralized configuration for profile, skills, projects, etc.
│   ├── hooks/
│   ├── sections/
│   ├── styles/
│   ├── utils/
│   ├── App.tsx
│   └── main.tsx
├── .env.example
├── vercel.json
└── vite.config.ts
```

## Getting Started

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Configure environment variables (optional for EmailJS):**
   Copy `.env.example` to `.env` and populate your EmailJS credentials:
   ```env
   VITE_EMAILJS_SERVICE_ID=your_service_id
   VITE_EMAILJS_TEMPLATE_ID=your_template_id
   VITE_EMAILJS_PUBLIC_KEY=your_public_key
   ```

3. **Run development server:**
   ```bash
   npm run dev
   ```

4. **Typecheck and production build:**
   ```bash
   npm run lint
   npm run build
   ```

## Adding Your Personal Assets

All personal data and asset paths are centralized in `src/data/`:

- **Professional Headshot:** Place your portrait image at `public/images/ansh-headshot.jpg` (or update `profileConfig.assets.headshotPath` in `src/data/profile.ts`).
- **Resume PDF:** Place your PDF at `public/resume/Ansh-Gangwar-Resume.pdf`. The Download Resume button and PDF viewer modal automatically detect and serve it.
- **Certificate Images & Verification Links:** Add certificate image files to `public/certificates/` and update `imagePath` / `verificationUrl` in `src/data/certifications.ts`.
- **Project Screenshots & Links:** Add InsightFlow screenshots to `public/images/` and configure `githubRepoUrl`, `liveDemoUrl`, or new project objects in `src/data/projects.ts`.

## Deploying to Vercel

1. Push this repository to GitHub.
2. Import the repository in [Vercel](https://vercel.com/).
3. Vercel automatically detects Vite and `vercel.json`.
4. Add your `VITE_EMAILJS_*` variables in Vercel **Project Settings → Environment Variables** and deploy.
