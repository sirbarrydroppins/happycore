import { testimonials } from '../../data/testimonials'
import TestimonialCard from '../ui/TestimonialCard'
import SectionWrapper from '../ui/SectionWrapper'

export default function Testimonials() {
  return (
    <SectionWrapper id="testimonials" className="bg-cream">
      <div className="flex flex-col gap-12">
        <div className="text-center flex flex-col gap-4">
          <span className="text-sage font-body text-sm tracking-widest uppercase">Client Love</span>
          <h2 className="font-display text-4xl text-charcoal">What Our Community Says</h2>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map(t => <TestimonialCard key={t.id} {...t} />)}
        </div>
      </div>
    </SectionWrapper>
  )
}
