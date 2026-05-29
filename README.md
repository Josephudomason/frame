# Photo Portfolio Website

A responsive photography portfolio built with React, TypeScript, Vite, Tailwind CSS, and React Router.

## Project Overview

This application presents a visual photography portfolio with category-based galleries and an interactive full-screen viewer. It is designed for fast loading, responsive browsing, and a polished user experience.

### Core capabilities

- Category-driven gallery browsing
- Dynamic route handling for gallery slug pages
- Fullscreen photo viewer with previous/next controls
- Keyboard support for modal navigation (`Esc`, `ArrowLeft`, `ArrowRight`)
- Smooth animations using `framer-motion`
- Contact form powered by EmailJS

## Features

- **Dynamic galleries:** route-based category pages generated from `src/Components/link.ts`
- **Fullscreen image viewer:** click any photo to open the modal and navigate images
- **Responsive UI:** Tailwind layout scales across mobile, tablet, and desktop screens
- **EmailJS contact form:** client-side email delivery using environment variables
- **Smooth transitions:** animated page and component entry effects

## Technology Stack

- React 19
- TypeScript
- Vite
- Tailwind CSS
- React Router DOM
- Framer Motion
- EmailJS

## Project Structure

- `src/App.tsx` — router and page layout
- `src/Components/` — UI components and navigation
- `src/PhotoComponents/WeddingPhotoPage.tsx` — gallery detail page and fullscreen viewer
- `src/Components/link.ts` — photo category and image data definitions
- `public/frame.png` — favicon/logo asset

## Getting Started

Install dependencies:

```bash
npm install
```

Launch development server:

```bash
npm run dev
```

Build production assets:

```bash
npm run build
```

Preview production build:

```bash
npm run preview
```

## EmailJS Configuration

This project uses EmailJS to send contact form submissions from the browser.

1. Install EmailJS:

```bash
npm install @emailjs/browser
```

2. Create or configure an EmailJS service and template.
3. Add the following values to a `.env` file in the project root:

```env
VITE_EMAILJS_SERVICE_ID=service_xxx
VITE_EMAILJS_TEMPLATE_ID=template_xxx
VITE_EMAILJS_PUBLIC_KEY=public_xxx
```

4. Restart the dev server.

### Notes

- Do not commit `.env` values to source control.
- Use a valid EmailJS template with matching field names (`name`, `email`, `message`).

## Git Workflow

Use the following commands for development and deployment:

```bash
git add .
git commit -m "chore: update README and commit project changes"
git push
```

## License

This repository is available for development and demonstration purposes.
