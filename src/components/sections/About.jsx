import Button from '../ui/Button'

export default function About() {
  return (
    <section id="about" className="section-padding bg-cream">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
        {/* Image placeholder */}
        <div className="aspect-square rounded-3xl bg-sage/10 flex items-center justify-center order-2 md:order-1">
          {/* TODO: Replace with studio or Rebecca photo */}
          <span className="text-sage/40 font-body text-sm text-center px-8">
            Studio photo or<br />Rebecca headshot
          </span>
        </div>

        {/* Text */}
        <div className="flex flex-col gap-6 order-1 md:order-2">
          <span className="text-sage font-body text-sm tracking-widest uppercase">About the Studio</span>
          <h2 className="font-display text-4xl text-charcoal leading-snug">
            A studio built on<br /><span className="italic text-sage">community and care</span>
          </h2>
          <p className="font-body text-charcoal/70 leading-relaxed">
            Happy Core Pilates is Hutto's premier destination for mindful movement. Our boutique studio is designed to be inviting and community-driven — every client receives expert guidance tailored to their unique goals and fitness level.
          </p>
          <p className="font-body text-charcoal/70 leading-relaxed">
            Whether you're returning from an injury, seeking to build core strength, or looking for a low-impact full-body workout, Rebecca and our instructors support you at every stage of your journey.
          </p>
          <Button href="/about" variant="outline" className="self-start">Meet Rebecca →</Button>
        </div>
      </div>
    </section>
  )
}
