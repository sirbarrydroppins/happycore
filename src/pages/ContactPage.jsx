import Contact from '../components/sections/Contact'

export default function ContactPage() {
  return (
    <>
      <section className="section-padding bg-warm">
        <div className="max-w-6xl mx-auto text-center flex flex-col gap-4">
          <span className="text-sage font-body text-sm tracking-widest uppercase">Say Hello</span>
          <h1 className="font-display text-5xl text-charcoal">Contact Us</h1>
          <p className="font-body text-charcoal/60 text-lg max-w-xl mx-auto">
            Questions, curiosity, or ready to start? We'd love to hear from you.
          </p>
        </div>
      </section>
      <Contact />
    </>
  )
}
