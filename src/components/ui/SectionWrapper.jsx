// SectionWrapper — consistent section padding and optional background
export default function SectionWrapper({ children, className = '', id }) {
  return (
    <section id={id} className={`section-padding ${className}`}>
      <div className="max-w-6xl mx-auto">
        {children}
      </div>
    </section>
  )
}
