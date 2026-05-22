import SectionWrapper from '../components/ui/SectionWrapper'
import Button from '../components/ui/Button'
import { bookingUrl } from '../data/navigation'

export default function AboutPage() {
  return (
    <>
      {/* Page Header */}
      <section className="section-padding bg-warm">
        <div className="max-w-6xl mx-auto text-center flex flex-col gap-4">
          <span className="text-sage font-body text-sm tracking-widest uppercase">Our Story</span>
          <h1 className="font-display text-5xl text-charcoal">Meet Rebecca</h1>
          <p className="font-body text-charcoal/60 text-lg max-w-2xl mx-auto">
            The heart behind Happy Core Pilates.
          </p>
        </div>
      </section>

      {/* Bio Section */}
      <SectionWrapper className="bg-cream">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Photo placeholder */}
          <div className="aspect-[3/4] rounded-3xl bg-sage/10 flex items-center justify-center">
            {/* TODO: Replace with Rebecca's headshot */}
            <span className="text-sage/40 font-body text-sm text-center px-8">Rebecca's photo here</span>
          </div>
          <div className="flex flex-col gap-6">
            <h2 className="font-display text-3xl text-charcoal">Hi, I'm Rebecca.</h2>
            {/* TODO: Fill in Rebecca's actual bio */}
            <p className="font-body text-charcoal/70 leading-relaxed">
              [Rebecca's bio goes here — her background, certifications, why she started Happy Core Pilates, her approach to teaching, and what she loves most about working with clients.]
            </p>
            <p className="font-body text-charcoal/70 leading-relaxed">
              [Additional paragraph about her teaching philosophy, the MELT Method training, or personal connection to Pilates.]
            </p>
            <div className="flex flex-col gap-2">
              <span className="font-body text-xs text-charcoal/40 uppercase tracking-wide">Certifications</span>
              <ul className="font-body text-sm text-charcoal/70 list-disc list-inside space-y-1">
                {/* TODO: Add real certifications */}
                <li>[Pilates Certification — Organization Name]</li>
                <li>[MELT Method Certification]</li>
                <li>[Additional credentials]</li>
              </ul>
            </div>
            <Button href={bookingUrl} variant="primary" className="self-start">Book With Rebecca</Button>
          </div>
        </div>
      </SectionWrapper>
    </>
  )
}
