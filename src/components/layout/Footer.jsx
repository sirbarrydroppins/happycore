import { Link } from 'react-router-dom'
import { navLinks, phone, phoneDisplay, address, instagram, facebook, bookingUrl } from '../../data/navigation'

export default function Footer() {
  return (
    <footer className="bg-charcoal text-cream/80 font-body">
      <div className="max-w-6xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-3 gap-12">
        {/* Brand */}
        <div className="flex flex-col gap-4">
          <span className="font-display text-xl text-cream">
            Happy Core <span className="text-sage">Pilates</span>
          </span>
          <p className="text-sm leading-relaxed text-cream/60">
            Hutto's boutique reformer Pilates studio — empowering you to move better, feel stronger, and live happier.
          </p>
        </div>

        {/* Nav */}
        <div className="flex flex-col gap-3">
          <span className="text-xs tracking-widest text-cream/40 uppercase">Navigate</span>
          {navLinks.map(link => (
            <Link key={link.path} to={link.path} className="text-sm hover:text-sage transition-colors">{link.label}</Link>
          ))}
          <a href={bookingUrl} target="_blank" rel="noopener noreferrer" className="text-sm hover:text-sage transition-colors">Book a Class ↗</a>
        </div>

        {/* Contact */}
        <div className="flex flex-col gap-3">
          <span className="text-xs tracking-widest text-cream/40 uppercase">Find Us</span>
          <a href={`tel:${phone}`} className="text-sm hover:text-sage transition-colors">{phoneDisplay}</a>
          <p className="text-sm text-cream/60">{address}</p>
          <div className="flex gap-4 mt-2">
            <a href={instagram} target="_blank" rel="noopener noreferrer" className="text-sm hover:text-sage transition-colors">Instagram</a>
            <a href={facebook} target="_blank" rel="noopener noreferrer" className="text-sm hover:text-sage transition-colors">Facebook</a>
          </div>
        </div>
      </div>
      <div className="border-t border-cream/10 px-6 py-4 max-w-6xl mx-auto flex justify-between items-center">
        <span className="text-xs text-cream/30">© {new Date().getFullYear()} Happy Core Pilates LLC</span>
        <span className="text-xs text-cream/30">Hutto, TX</span>
      </div>
    </footer>
  )
}
