import Button from '../ui/Button'

export default function Mission() {
  return (
    <section className="section-padding bg-sage text-cream">
      <div className="max-w-4xl mx-auto text-center flex flex-col gap-8">
        <span className="font-body text-sm tracking-widest uppercase text-cream/60">Our Mission</span>
        <h2 className="font-display text-4xl md:text-5xl leading-snug">
          Empower every individual to move better, feel stronger, and{' '}
          <span className="italic">live happier.</span>
        </h2>
        <p className="font-body text-cream/80 text-lg leading-relaxed">
          Through mindful movement, personalized coaching, and genuine community connection, we help you build strength, balance, and confidence for lifelong health and well-being.
        </p>
        <Button href="/contact" variant="outline" className="self-center border-cream text-cream hover:bg-cream hover:text-sage">
          Join Our Community
        </Button>
      </div>
    </section>
  )
}
