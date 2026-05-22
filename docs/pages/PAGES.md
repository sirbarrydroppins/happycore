# Pages Reference — Happy Core Pilates

## Page Routes

| Route | File | Status |
|---|---|---|
| `/` | `src/pages/Home.jsx` | ✅ Built |
| `/about` | `src/pages/AboutPage.jsx` | ⚠️ Needs Rebecca's real bio |
| `/services` | `src/pages/ServicesPage.jsx` | ✅ Built |
| `/contact` | `src/pages/ContactPage.jsx` | ⚠️ Needs form backend |

## Home Page (`/`)
Sections in order: Hero → About → Services → Mission → Testimonials → Contact

## About Page (`/about`)
- Header with "Meet Rebecca" headline
- Bio section with photo (placeholder) + text + certifications list
- TODO: Rebecca's headshot photo
- TODO: Rebecca's actual bio paragraph(s)
- TODO: Real certification list

## Services Page (`/services`)
- Header section
- 2-column service card grid (pulls from `src/data/services.js`)
- Pricing CTA section linking to Arketa

## Contact Page (`/contact`)
- Header section
- Reuses `Contact` section component (same as homepage)

---

## Global TODOs

### Content
- [ ] Rebecca's bio text (AboutPage.jsx)
- [ ] Rebecca's certifications list (AboutPage.jsx)
- [ ] Hero image — reformer class or studio lifestyle photo
- [ ] Rebecca headshot
- [ ] Studio interior photos (for About section)
- [ ] Real brand hex colors (update tailwind.config.js)
- [ ] Real logo file (replace text fallback in Navbar + Footer)
- [ ] Favicon

### Functionality
- [ ] Contact form backend — recommend Formspree (free, no backend needed)
  Add `action="https://formspree.io/f/YOUR_ID"` to the form element
- [ ] Verify Arketa booking URL is correct
- [ ] Add Google Maps embed to Contact section
- [ ] ClassPass badge/link (optional)
- [ ] SEO meta tags per page (currently only homepage has meta description)

### Future Pages (Nice to Have)
- [ ] `/new-client` — intro offer landing page ("Try your first class")
- [ ] `/faq` — common questions about reformer Pilates, what to expect, etc.
- [ ] `/schedule` — embedded Arketa widget or iframe
