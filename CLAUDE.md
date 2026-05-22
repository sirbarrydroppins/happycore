# CLAUDE.md — Happy Core Pilates Website

> This file is the master navigation guide for Claude Code (or any AI assistant) working on this project.
> Read this first before touching any file. It tells you where everything lives and why.

---

## Project Summary

A custom React + Vite website for **Happy Core Pilates**, a boutique reformer Pilates studio in Hutto, TX.
Owner: Rebecca. Built to replace a basic Skip-generated single-pager.
Deploy target: **Netlify** (drag `/dist` folder or connect GitHub repo).

---

## Stack

| Tool | Purpose |
|---|---|
| React 18 | UI framework |
| Vite | Build tool / dev server |
| React Router v6 | Client-side routing |
| Tailwind CSS v3 | Styling (utility classes) |
| Google Fonts | Playfair Display (headings) + Inter (body) |

---

## Folder Map

```
happy-core-pilates/
│
├── CLAUDE.md                  ← YOU ARE HERE — master nav guide
├── index.html                 ← App shell, loads fonts, sets meta
├── package.json               ← Dependencies + scripts
├── vite.config.js             ← Vite config
├── tailwind.config.js         ← Brand colors + fonts live here
├── postcss.config.js          ← Required for Tailwind
├── .gitignore
│
├── public/                    ← Static files served as-is
│   └── favicon.ico            ← TODO: replace with real favicon
│
├── src/
│   ├── main.jsx               ← React entry point
│   ├── App.jsx                ← Router + layout shell
│   │
│   ├── styles/
│   │   └── index.css          ← Tailwind directives + global base styles
│   │
│   ├── data/                  ← All editable content lives here (not in components)
│   │   ├── services.js        ← Service cards (title, description, CTA, link)
│   │   ├── testimonials.js    ← Client reviews
│   │   └── navigation.js      ← Nav links, phone, address, social URLs, booking URL
│   │
│   ├── assets/
│   │   ├── images/            ← Drop real photos here, reference in components
│   │   └── fonts/             ← Local fonts if needed (currently using Google Fonts)
│   │
│   ├── components/
│   │   ├── layout/            ← See docs/components/COMPONENTS.md
│   │   │   ├── Navbar.jsx     ← Sticky top nav with mobile hamburger
│   │   │   └── Footer.jsx     ← 3-column footer with links + socials
│   │   │
│   │   ├── sections/          ← Full-width page sections, used in pages/
│   │   │   ├── Hero.jsx       ← Landing hero with headline + image
│   │   │   ├── About.jsx      ← Studio intro + image
│   │   │   ├── Services.jsx   ← 4-card services grid
│   │   │   ├── Mission.jsx    ← Sage-background mission statement
│   │   │   ├── Testimonials.jsx ← 3-card testimonial grid
│   │   │   └── Contact.jsx    ← Contact form + studio info
│   │   │
│   │   └── ui/                ← Small reusable primitives
│   │       ├── Button.jsx     ← primary / outline / ghost variants
│   │       ├── ServiceCard.jsx
│   │       ├── TestimonialCard.jsx
│   │       └── SectionWrapper.jsx ← Consistent section padding + max-width
│   │
│   └── pages/                 ← Route-level components
│       ├── Home.jsx           ← / (all sections stacked)
│       ├── AboutPage.jsx      ← /about (Meet Rebecca)
│       ├── ServicesPage.jsx   ← /services
│       └── ContactPage.jsx    ← /contact
│
└── docs/                      ← Brand + dev reference docs
    ├── brand/
    │   ├── BRAND.md           ← Color palette, fonts, logo notes
    │   ├── COLORS.md          ← Tailwind color token reference
    │   └── VOICE.md           ← Brand voice, tone, copy guidelines
    ├── pages/
    │   └── PAGES.md           ← What each page contains + TODO list
    └── components/
        └── COMPONENTS.md      ← Component API reference
```

---

## Common Tasks for Claude Code

### Change a color
→ Edit `tailwind.config.js` under `theme.extend.colors`

### Update phone, address, or booking URL
→ Edit `src/data/navigation.js` — changes reflect everywhere

### Add/edit a service
→ Edit `src/data/services.js`

### Add/edit a testimonial
→ Edit `src/data/testimonials.js`

### Add a real photo
→ Drop image in `src/assets/images/`, then update the `TODO` comment in the relevant section component

### Add a new page
→ Create `src/pages/NewPage.jsx`, add a `<Route>` in `App.jsx`, add a link in `navigation.js`

### Change fonts
→ Update the Google Fonts link in `index.html` + `tailwind.config.js` fontFamily

---

## Running the Project

```bash
npm install
npm run dev       # localhost dev server
npm run build     # outputs to /dist — deploy this folder
npm run preview   # preview the production build locally
```

## Deploy to Netlify
1. Run `npm run build`
2. Drag the `/dist` folder to app.netlify.com/drop
   — OR —
   Connect the GitHub repo and set build command: `npm run build`, publish dir: `dist`

---

## What Still Needs Real Content (TODOs)
See `docs/pages/PAGES.md` for the full list.
Key items: hero photo, Rebecca bio + headshot, certifications, real brand colors, favicon, form backend.
