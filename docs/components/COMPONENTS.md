# Components Reference — Happy Core Pilates

## Layout Components

### `Navbar.jsx`
- Sticky, `backdrop-blur` on scroll
- Desktop: logo left, nav links center, CTA button right
- Mobile: hamburger toggle with slide-down menu
- Active route highlighted in sage green
- All links/URLs pulled from `src/data/navigation.js`

### `Footer.jsx`
- Dark charcoal background
- 3-column grid: Brand blurb | Nav links | Contact info + socials
- Copyright year auto-updates via `new Date().getFullYear()`

---

## Section Components

### `Hero.jsx`
- Full viewport height, `bg-warm`
- 2-column: text left, image right
- Decorative background circles (pure CSS, no images needed)
- Image slot: replace placeholder div with `<img>` tag

### `About.jsx`
- 2-column: image left, text right (reversed on mobile)
- Links to `/about` page for full Rebecca bio

### `Services.jsx`
- Pulls from `src/data/services.js`
- 4-column grid on desktop, 2 on tablet, 1 on mobile

### `Mission.jsx`
- Full-width sage background block
- Large display quote with italic emphasis

### `Testimonials.jsx`
- Pulls from `src/data/testimonials.js`
- 3-column card grid

### `Contact.jsx`
- 2-column: studio info left, form right
- Form has success state (shows confirmation after submit)
- TODO: wire up to Formspree or similar

---

## UI Components

### `Button.jsx`
Props: `href`, `variant` ('primary' | 'outline' | 'ghost'), `className`, any button/anchor props
- External `href` values auto-get `target="_blank"`

### `ServiceCard.jsx`
Props: `title`, `description`, `icon` (emoji), `cta` (button label), `ctaLink`

### `TestimonialCard.jsx`
Props: `name`, `quote`

### `SectionWrapper.jsx`
Props: `id`, `className`, `children`
Adds `max-w-6xl mx-auto` + `section-padding` consistently
