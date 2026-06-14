# Krish Sharma — Portfolio

A modern, animated portfolio built with **React + Vite**.

## Stack
- React 18
- Vite 5
- CSS (custom, no framework)
- Font Awesome 6 (via CDN)
- Google Fonts: Inter + Syne

## Setup

```bash
# 1. Install dependencies
npm install

# 2. Start dev server
npm run dev

# 3. Build for production
npm run build

# 4. Preview production build
npm run preview
```

## Project Structure

```
portfolio/
├── public/
│   └── assets/          ← images, PDF resume, svg
├── src/
│   ├── components/      ← Nav, Hero, About, Skills, Projects, Services, Qualification, Contact, Footer, ScrollUp
│   ├── hooks/           ← useTyped, useReveal
│   ├── data.js          ← all content (projects, skills, contact, etc.)
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css        ← all styles
└── index.html
```

## Customization

All content is in `src/data.js` — update projects, skills, and contact info there.

To update the resume, replace `public/assets/Resume.pdf`.

## Deployment

Deploy instantly to Vercel:
```bash
npm install -g vercel
vercel
```
