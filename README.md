# Pai

A React + Vite frontend for AI-powered content creation and image editing tools, authenticated with Clerk and styled with Tailwind CSS.

## Features

- **Article Writer** (`/ai/write-article`) — Generate full-length articles.
- **Blog Title Generator** (`/ai/blog-title`) — Generate blog titles from keywords and categories.
- **Image Generator** (`/ai/generate-images`) — Create AI-generated images in different styles.
- **Background Remover** (`/ai/remove-background`) — Remove backgrounds from uploaded images.
- **Object Remover** (`/ai/remove-object`) — Remove specific objects from images.
- **Resume Reviewer** (`/ai/review-resume`) — Upload and review resumes.
- **Dashboard & Community** (`/ai`, `/ai/community`) — View creations and community posts.

## Tech Stack

- React 19 & Vite 7
- Tailwind CSS 4
- React Router 7
- Clerk (`@clerk/clerk-react`)
- Axios
- Lucide React & React Hot Toast

## Getting Started

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Configure environment variables:**
   Copy `.env.example` to `.env` and fill in your values:
   ```bash
   cp .env.example .env
   ```

   Required variables:
   - `VITE_CLERK_PUBLISHABLE_KEY` — Your Clerk publishable key
   - `VITE_BASE_URL` — Base URL of the backend API

3. **Start the development server:**
   ```bash
   npm run dev
   ```

## Scripts

- `npm run dev` — Start the Vite dev server
- `npm run build` — Build for production into `dist/`
- `npm run preview` — Preview the production build locally
- `npm run lint` — Run ESLint
