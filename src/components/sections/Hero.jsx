import Button from '../ui/Button'
import { bookingUrl } from '../../data/navigation'

export default function Hero() {
  return (
    <section className="relative bg-warm min-h-[90vh] flex items-center overflow-hidden">
      {/* Background decorative circle */}
      <div className="absolute right-0 top-0 w-[600px] h-[600px] bg-sage/10 rounded-full translate-x-1/3 -translate-y-1/4 pointer-events-none" />
      <div className="absolute left-0 bottom-0 w-[300px] h-[300px] bg-blush/20 rounded-full -translate-x-1/2 translate-y-1/4 pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 md:px-12 lg:px-24 py-24 grid md:grid-cols-2 gap-12 items-center relative z-10">
        {/* Text */}
        <div className="flex flex-col gap-6">
          <span className="text-sage font-body text-sm tracking-widest uppercase">Hutto, TX</span>
          <h1 className="font-display text-5xl md:text-6xl text-charcoal leading-tight">
            Move.<br />
            Strengthen.<br />
            <span className="text-sage italic">Thrive.</span>
          </h1>
          <p className="font-body text-charcoal/70 text-lg leading-relaxed max-w-md">
            Expert-led reformer Pilates in a welcoming boutique studio. Whether you're recovering from injury or just getting started, there's a place for you here.
          </p>
          <div className="flex flex-wrap gap-4">
            <Button href={bookingUrl} variant="primary">Book a Class</Button>
            <Button href="/contact" variant="outline">Free Discovery Call</Button>
          </div>
        </div>

        {/* Image placeholder — replace src with real photo */}
        <div className="relative">
          <div className="aspect-[4/5] rounded-3xl bg-sage/20 flex items-center justify-center overflow-hidden">
            {/* TODO: Replace with <img src="/src/assets/images/hero.jpg" alt="..." className="w-full h-full object-cover" /> */}
            <span className="text-sage/40 font-body text-sm text-center px-8">
              Hero image goes here<br />(reformer class or studio photo)
            </span>
          </div>
          {/* Floating badge */}
          <div className="absolute -bottom-4 -left-4 bg-white rounded-2xl shadow-lg px-5 py-4">
            <p className="font-display text-2xl text-charcoal">All Levels</p>
            <p className="font-body text-xs text-charcoal/50">Beginners welcome</p>
          </div>
        </div>
      </div>
    </section>
  )
}
