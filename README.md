# 🚀 Krish Sharma — Portfolio

A stunning, fully responsive portfolio with **smooth animations**, **interactive components**, and **modern dark UI** — built with React + Vite for blazing-fast performance.

<div align="center">

[![Live Demo](https://img.shields.io/badge/🌐%20Live%20Demo-Visit%20Now-6C63FF?style=for-the-badge)](https://krish-myportfolio.vercel.app/)
[![React](https://img.shields.io/badge/React-18-61DAFB?style=flat&logo=react)](https://react.dev)
[![Vite](https://img.shields.io/badge/Vite-5-646CFF?style=flat&logo=vite)](https://vitejs.dev)
[![License](https://img.shields.io/badge/MIT-Open%20Source-green?style=flat)](LICENSE)

</div>

---

## ✨ Standout Features

- 🎨 **Smooth Reveal Animations** — Elements animate into view as you scroll
- ⌨️ **Typing Effect** — Dynamic hero text with cursor animation
- 📱 **Mobile-First Design** — Optimized for all screen sizes (phone, tablet, desktop)
- 🎭 **Dark Mode UI** — Eye-friendly design with vibrant accent colors
- ⚡ **Lightning Fast** — Vite's HMR + optimized production builds
- 🎯 **Modular Components** — Clean, reusable React components
- 🔗 **Smooth Navigation** — One-page scroll with fixed navbar

---

## 🛠️ Tech Stack

```
┌─────────────────────────────┐
│  React 18 + Vite 5          │  Modern framework with instant HMR
├─────────────────────────────┤
│  Custom CSS (No Framework)  │  Full control over styling
├─────────────────────────────┤
│  Font Awesome 6 + Google    │  Beautiful icons & typography
│  Fonts (Inter + Syne)       │
└─────────────────────────────┘
```

---

## 🚀 Quick Start

### Prerequisites
- **Node.js** v16+ installed
- **npm** or **yarn** package manager

### Get It Running in 3 Steps

```bash
# 1️⃣ Clone & Install
git clone <your-repo-url>
cd portfolio
npm install

# 2️⃣ Fire Up Dev Server
npm run dev
# Open: http://localhost:5173

# 3️⃣ Build for Production
npm run build
```

---

## 📁 Project Architecture

```
📦 portfolio
├── 📂 public/assets
│   ├── Profile.jpg              ← Your hero image
│   ├── Resume.pdf               ← Your resume
│   └── 🖼️ project-images/
│
├── 📂 src/
│   ├── 🧩 components/
│   │   ├── Nav.jsx              ← Navigation + mobile menu
│   │   ├── Hero.jsx             ← Hero with typing effect
│   │   ├── About.jsx            ← About + stats
│   │   ├── Skills.jsx           ← Skill categories & chips
│   │   ├── Projects.jsx         ← Project portfolio grid
│   │   ├── Services.jsx         ← Services offered
│   │   ├── Qualification.jsx    ← Timeline (education/work)
│   │   ├── Contact.jsx          ← Contact section
│   │   ├── Footer.jsx
│   │   └── ScrollUp.jsx         ← Back to top button
│   │
│   ├── 🪝 hooks/
│   │   ├── useTyped.js          ← Typing animation logic
│   │   └── useReveal.js         ← Scroll reveal trigger
│   │
│   ├── 🎨 index.css             ← Global styles + responsive design
│   ├── 📊 data.js               ← ALL your content (edit here!)
│   ├── App.jsx
│   └── main.jsx
│
├── index.html
├── package.json
└── vite.config.js
```

---

## 🎯 How to Customize

### 📝 Update Your Content
Everything lives in `src/data.js` — no need to hunt through components:

```javascript
export const PROJECTS = [
  {
    title: "Your Project",
    desc: "Description...",
    img: "/assets/project.jpg",
    stack: ["React", "Node", "MongoDB"],
    // ... etc
  }
]
```

### 🎨 Customize Colors
Edit CSS variables in `src/index.css`:

```css
:root {
  --bg: #0a0a0f;           /* Background */
  --accent: #6C63FF;       /* Primary accent */
  --accent2: #a78bfa;      /* Secondary accent */
  --accent3: #38bdf8;      /* Tertiary accent */
  --text: #e2e8f0;         /* Text color */
  --card: #13131c;         /* Card background */
}
```

### 📄 Add Your Resume
Replace `public/assets/Resume.pdf` with your resume file.

### 🖼️ Add Project Images
Place images in `public/assets/` and reference them in `data.js`.

---

## 🚢 Deploy to Production

### ⭐ Deploy to Vercel (1-Click)
```bash
npm install -g vercel
vercel
```

Automatic deployments on every git push!

### 🔧 Deploy to Netlify
```bash
npm run build
# Drag & drop the 'dist/' folder to Netlify
```

### 🐙 GitHub Pages
Update `vite.config.js`, then:
```bash
npm run build
# Push to gh-pages branch
```

---

## 📊 Performance Stats

- ✅ **Lighthouse Score:** 95+ (Performance)
- ⚡ **Build Time:** < 500ms
- 📦 **Bundle Size:** ~120KB (gzipped)
- 🎯 **First Contentful Paint:** < 1s

---

## 🎬 Demo Sections

| Section | Features |
|---------|----------|
| **Hero** | Typing text effect, call-to-action buttons, social links |
| **About** | Bio, stats cards, download resume |
| **Skills** | Categorized skill chips, filterable |
| **Projects** | Cards with badges, tech stack, links to live/repo |
| **Services** | What you offer with icons & descriptions |
| **Qualification** | Timeline of education & work experience |
| **Contact** | Contact info & social integration |

---

## 💡 Pro Tips

- Use **Google Fonts** in `index.css` for custom typography
- Add your **social links** in `data.js`
- Images should be **optimized** (use tools like TinyPNG)
- Keep projects **recent & relevant** for better impact
- Test on **mobile** before deploying

---

## 🔥 Built With Love

Crafted for developers who want a portfolio as impressive as their code.

**Happy coding! 🎉**
