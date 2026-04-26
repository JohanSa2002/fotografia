import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const navLinks = [
  { label: 'Work', href: '#showcase' },
  { label: 'Services', href: '#services' },
  { label: 'Studio', href: '#archive' },
  { label: 'Contact', href: '#footer' },
]

export default function Navigation() {
  const navRef = useRef<HTMLElement>(null)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 100)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    if (!navRef.current) return
    gsap.fromTo(
      navRef.current,
      { y: -100, opacity: 0 },
      { y: 0, opacity: 1, duration: 1.2, ease: 'power4.out', delay: 0.5 }
    )
  }, [])

  const scrollTo = (href: string) => {
    const el = document.querySelector(href)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <nav
      ref={navRef}
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-cream/70 backdrop-blur-xl border-b border-charcoal/10'
          : 'bg-transparent'
      }`}
    >
      <div className="flex items-center justify-between px-8 lg:px-16 py-5">
        <a
          href="#"
          onClick={(e) => {
            e.preventDefault()
            window.scrollTo({ top: 0, behavior: 'smooth' })
          }}
          className="font-serif text-2xl tracking-tight text-charcoal"
        >
          LUMEN
        </a>

        <div className="hidden md:flex items-center gap-10">
          {navLinks.map((link) => (
            <button
              key={link.label}
              onClick={() => scrollTo(link.href)}
              className="text-[13px] uppercase tracking-widest font-medium text-charcoal/80 hover:text-charcoal transition-colors duration-300"
            >
              {link.label}
            </button>
          ))}
        </div>

        <button
          onClick={() => scrollTo('#footer')}
          className="bg-terracotta text-cream px-6 py-2.5 rounded-full text-[13px] uppercase tracking-wider font-medium hover:bg-charcoal transition-colors duration-300"
        >
          Book Now
        </button>
      </div>
    </nav>
  )
}
