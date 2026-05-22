import Button from './Button'

// ServiceCard — displays a single service offering
export default function ServiceCard({ title, description, icon, cta, ctaLink }) {
  return (
    <div className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-md transition-shadow duration-200 flex flex-col gap-4">
      <span className="text-4xl">{icon}</span>
      <h3 className="font-display text-xl text-charcoal">{title}</h3>
      <p className="text-charcoal/70 font-body text-sm leading-relaxed flex-1">{description}</p>
      <Button href={ctaLink} variant="outline" className="self-start">{cta}</Button>
    </div>
  )
}
