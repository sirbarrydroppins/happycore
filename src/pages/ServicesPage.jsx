import { services } from '../data/services'
import ServiceCard from '../components/ui/ServiceCard'
import SectionWrapper from '../components/ui/SectionWrapper'
import Button from '../components/ui/Button'
import { bookingUrl } from '../data/navigation'

export default function ServicesPage() {
  return (
    <>
      {/* Header */}
      <section className="section-padding bg-warm">
        <div className="max-w-6xl mx-auto text-center flex flex-col gap-4">
          <span className="text-sage font-body text-sm tracking-widest uppercase">What We Offer</span>
          <h1 className="font-display text-5xl text-charcoal">Our Services</h1>
          <p className="font-body text-charcoal/60 text-lg max-w-2xl mx-auto">
            Every body is different. We offer a range of sessions so you can find exactly the right fit.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <SectionWrapper className="bg-cream">
        <div className="grid sm:grid-cols-2 gap-8">
          {services.map(s => <ServiceCard key={s.id} {...s} />)}
        </div>
      </SectionWrapper>

      {/* Pricing CTA */}
      <section className="section-padding bg-sage text-cream text-center">
        <div className="max-w-2xl mx-auto flex flex-col gap-6">
          <h2 className="font-display text-3xl">Ready to see pricing?</h2>
          <p className="font-body text-cream/80">
            View our full class schedule, membership options, and pricing on our booking platform.
          </p>
          <Button href={bookingUrl} variant="outline" className="self-center border-cream text-cream hover:bg-cream hover:text-sage">
            View Pricing & Schedule ↗
          </Button>
        </div>
      </section>
    </>
  )
}
