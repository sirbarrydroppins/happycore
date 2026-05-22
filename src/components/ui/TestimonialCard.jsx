// TestimonialCard — a single client review
export default function TestimonialCard({ name, quote }) {
  return (
    <div className="bg-warm rounded-2xl p-8 flex flex-col gap-4">
      <p className="font-display italic text-charcoal/80 text-lg leading-relaxed">"{quote}"</p>
      <span className="font-body font-semibold text-sage text-sm tracking-wide">— {name}</span>
    </div>
  )
}
