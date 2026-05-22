import { services } from '../../data/services'
import ServiceCard from '../ui/ServiceCard'
import SectionWrapper from '../ui/SectionWrapper'

export default function Services() {
  return (
    <SectionWrapper id="services" className="bg-warm">
      <div className="flex flex-col gap-12">
        <div className="text-center max-w-2xl mx-auto flex flex-col gap-4">
          <span className="text-sage font-body text-sm tracking-widest uppercase">What We Offer</span>
          <h2 className="font-display text-4xl text-charcoal">Our Pilates Services</h2>
          <p className="font-body text-charcoal/60 leading-relaxed">
            From small-group reformer classes to private sessions and self-care techniques, we have a program that fits where you are right now.
          </p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map(s => <ServiceCard key={s.id} {...s} />)}
        </div>
      </div>
    </SectionWrapper>
  )
}
