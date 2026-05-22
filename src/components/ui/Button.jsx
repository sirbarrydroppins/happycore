// Button — reusable CTA button
// Variants: 'primary' (sage filled) | 'outline' (sage border) | 'ghost' (text only)
export default function Button({ children, href, variant = 'primary', className = '', ...props }) {
  const base = 'inline-block px-7 py-3 rounded-full font-body font-medium text-sm tracking-wide transition-all duration-200'
  const variants = {
    primary: 'bg-sage text-white hover:bg-sage-dark',
    outline: 'border-2 border-sage text-sage hover:bg-sage hover:text-white',
    ghost:   'text-sage hover:underline',
  }
  const cls = `${base} ${variants[variant]} ${className}`

  if (href) {
    const isExternal = href.startsWith('http')
    return (
      <a href={href} className={cls} target={isExternal ? '_blank' : undefined} rel={isExternal ? 'noopener noreferrer' : undefined} {...props}>
        {children}
      </a>
    )
  }
  return <button className={cls} {...props}>{children}</button>
}
