# Streaming Dashboard Clone

A simplified Netflix/Hulu-inspired streaming service dashboard built with **Next.js 14**, **TypeScript**, and **Tailwind CSS**.

## Features

- 🎬 **Hero Banner** — featured movie with backdrop image
- 📽️ **Movie Rows** — horizontal scrolling with links
- 🎯 **Detail Pages** — dynamic routes for movies
- 📊 **Dashboard** — analytics and user table
- 🖼️ **Image Optimization** — Next.js `<Image />`
- 🎨 **Tailwind CSS** — dark-themed responsive UI

## Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **API:** TMDB (mock data by default)

## Getting Started

Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Commands

```bash
npm run dev      # Development (hot-reload)
npm run build    # Production build
npm start        # Start production server
npm run lint     # Linting
```

## Using Real TMDB API

Currently using mock data from `lib/mockMovies.ts`. To use real TMDB:

1. **Get API key:** [https://www.themoviedb.org/settings/api](https://www.themoviedb.org/settings/api)
2. **Create `.env.local`:**
   ```
   TMDB_API_KEY=your_key_here
   ```
3. **Update `lib/tmdb.ts`** to call real endpoints
4. **Restart:** `npm run dev`

## Deployment

### GitHub
```bash
git init
git add .
git commit -m "feat: streaming dashboard"
git remote add origin https://github.com/your-username/repo.git
git push -u origin main
```

### Vercel
1. Visit [https://vercel.com](https://vercel.com)
2. Import GitHub repo
3. Deploy
4. Add `TMDB_API_KEY` in Environment Variables if using real API

## Project Structure

```
app/
├── components/
│   ├── HeroBanner.tsx
│   ├── MovieRow.tsx
│   └── ... (dashboard components)
├── movie/[id]/page.tsx
├── page.tsx
└── layout.js

lib/
├── tmdb.ts
└── mockMovies.ts

types/
└── movie.ts
```

## Learn More

- [Next.js](https://nextjs.org/docs)
- [Tailwind CSS](https://tailwindcss.com)
- [TMDB API](https://www.themoviedb.org/settings/api)

---

**Status:** ✅ Mock ready | ⏳ TMDB ready (add key)
**Updated:** November 14, 2025
