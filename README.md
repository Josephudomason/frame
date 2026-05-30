# my-app

A photography portfolio built with React, TypeScript, Vite, Tailwind CSS, React Router, Framer Motion, and EmailJS.

## Features

- Home, gallery, services, and contact pages
- Category-based photo galleries
- Fullscreen gallery viewer with next, previous, and keyboard controls
- Responsive navigation for desktop and mobile
- Contact form powered by EmailJS

## Project Structure

- `src/App.tsx` - app routes
- `src/Components/` - page sections and shared UI
- `src/Components/link.ts` - photo data and gallery category definitions
- `src/PhotoComponents/WeddingPhotoPage.tsx` - gallery category page and image viewer
- `public/` - public assets and static hosting redirects

## Setup

```bash
npm install
```

Create a `.env` file in the project root:

```env
VITE_EMAILJS_SERVICE_ID=service_xxx
VITE_EMAILJS_TEMPLATE_ID=template_xxx
VITE_EMAILJS_PUBLIC_KEY=public_xxx
```

Use `.env.example` as the template. Do not commit real `.env` values.

## Scripts

```bash
npm run dev
npm run lint
npm run build
npm run preview
```

## Deployment

Build command:

```bash
npm run build
```

Publish directory:

```text
dist
```

For deployment, add the same EmailJS environment variables in the hosting platform.

SPA routing fallback files are included:

- `vercel.json` for Vercel
- `public/_redirects` for Netlify-style static hosting
