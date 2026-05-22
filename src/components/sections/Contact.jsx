import { useState } from 'react'
import SectionWrapper from '../ui/SectionWrapper'
import Button from '../ui/Button'
import { phone, phoneDisplay, address, bookingUrl } from '../../data/navigation'

export default function Contact() {
  const [form, setForm] = useState({ firstName: '', lastName: '', email: '', message: '' })
  const [sent, setSent] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    // TODO: wire up to a real form service (Formspree, Netlify Forms, etc.)
    console.log('Form submitted:', form)
    setSent(true)
  }

  return (
    <SectionWrapper id="contact" className="bg-warm">
      <div className="grid md:grid-cols-2 gap-16 items-start">
        {/* Info */}
        <div className="flex flex-col gap-8">
          <div className="flex flex-col gap-4">
            <span className="text-sage font-body text-sm tracking-widest uppercase">Get in Touch</span>
            <h2 className="font-display text-4xl text-charcoal">Let's find your perfect fit.</h2>
            <p className="font-body text-charcoal/70 leading-relaxed">
              Not sure which class or program is right for you? Reach out — we'd love to help you get started.
            </p>
          </div>
          <div className="flex flex-col gap-3 font-body text-sm text-charcoal/70">
            <a href={`tel:${phone}`} className="hover:text-sage transition-colors">📞 {phoneDisplay}</a>
            <p>📍 {address}</p>
            <a href={bookingUrl} target="_blank" rel="noopener noreferrer" className="hover:text-sage transition-colors">🗓 Book directly on Arketa ↗</a>
          </div>
        </div>

        {/* Form */}
        {sent ? (
          <div className="bg-white rounded-2xl p-8 text-center flex flex-col gap-4">
            <span className="text-4xl">🌿</span>
            <h3 className="font-display text-2xl text-charcoal">Message received!</h3>
            <p className="font-body text-charcoal/60">Rebecca will be in touch soon. In the meantime, feel free to browse the schedule.</p>
            <Button href={bookingUrl} variant="primary">View Schedule</Button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="bg-white rounded-2xl p-8 flex flex-col gap-5">
            <div className="grid grid-cols-2 gap-4">
              <div className="flex flex-col gap-1">
                <label className="font-body text-xs text-charcoal/50 uppercase tracking-wide">First Name</label>
                <input required className="border border-sage/30 rounded-lg px-4 py-2.5 font-body text-sm focus:outline-none focus:border-sage"
                  value={form.firstName} onChange={e => setForm({...form, firstName: e.target.value})} />
              </div>
              <div className="flex flex-col gap-1">
                <label className="font-body text-xs text-charcoal/50 uppercase tracking-wide">Last Name</label>
                <input required className="border border-sage/30 rounded-lg px-4 py-2.5 font-body text-sm focus:outline-none focus:border-sage"
                  value={form.lastName} onChange={e => setForm({...form, lastName: e.target.value})} />
              </div>
            </div>
            <div className="flex flex-col gap-1">
              <label className="font-body text-xs text-charcoal/50 uppercase tracking-wide">Email</label>
              <input type="email" required className="border border-sage/30 rounded-lg px-4 py-2.5 font-body text-sm focus:outline-none focus:border-sage"
                value={form.email} onChange={e => setForm({...form, email: e.target.value})} />
            </div>
            <div className="flex flex-col gap-1">
              <label className="font-body text-xs text-charcoal/50 uppercase tracking-wide">Message</label>
              <textarea rows={4} required className="border border-sage/30 rounded-lg px-4 py-2.5 font-body text-sm focus:outline-none focus:border-sage resize-none"
                value={form.message} onChange={e => setForm({...form, message: e.target.value})} />
            </div>
            <Button variant="primary" className="w-full text-center">Send Message</Button>
          </form>
        )}
      </div>
    </SectionWrapper>
  )
}
