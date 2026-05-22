/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Happy Core Pilates brand palette
        // Edit these to match Rebecca's real colors when available
        cream:   '#FAF7F2',
        sage:    '#8FAF8A',
        'sage-dark': '#6B8F65',
        blush:   '#E8C4B8',
        charcoal: '#2E2E2E',
        warm:    '#F5EDE4',
      },
      fontFamily: {
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        body:    ['"Inter"', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
