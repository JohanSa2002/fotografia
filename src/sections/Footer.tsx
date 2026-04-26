import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Instagram, Mail, Phone, MapPin } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

export default function Footer() {
  const sectionRef = useRef<HTMLElement>(null)
  const headingRef = useRef<HTMLHeadingElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Massive heading reveal
      if (headingRef.current) {
        gsap.fromTo(
          headingRef.current,
          { y: 100, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1.2,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: headingRef.current,
              start: 'top 90%',
              toggleActions: 'play none none reverse',
            },
          }
        )
      }

      // Content reveal
      if (contentRef.current) {
        gsap.fromTo(
          contentRef.current.children,
          { y: 40, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            ease: 'power3.out',
            stagger: 0.1,
            scrollTrigger: {
              trigger: contentRef.current,
              start: 'top 85%',
              toggleActions: 'play none none reverse',
            },
          }
        )
      }
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <footer
      id="footer"
      ref={sectionRef}
      className="bg-charcoal min-h-[80vh] flex flex-col justify-between py-24 md:py-32 px-8 md:px-16"
    >
      {/* Main CTA heading */}
      <div className="max-w-7xl mx-auto w-full">
        <h2
          ref={headingRef}
          className="font-serif text-[10vw] md:text-[7vw] leading-[0.95] tracking-tight text-cream"
        >
          START A<br />PROJECT
        </h2>

        {/* CTA Button */}
        <div className="mt-12 md:mt-16">
          <a
            href="mailto:hello@lumenstudio.com"
            className="inline-flex items-center gap-4 bg-terracotta text-cream px-10 py-5 rounded-full text-base uppercase tracking-wider font-medium hover:bg-cream hover:text-charcoal transition-all duration-300"
          >
            <span>Get in Touch</span>
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </div>
      </div>

      {/* Contact info grid */}
      <div
        ref={contentRef}
        className="max-w-7xl mx-auto w-full mt-24 md:mt-40 grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8"
      >
        {/* Email */}
        <div>
          <div className="flex items-center gap-3 mb-4">
            <Mail className="w-4 h-4 text-terracotta" />
            <p className="text-xs uppercase tracking-[0.2em] text-cream/50 font-medium">
              Email
            </p>
          </div>
          <a
            href="mailto:hello@lumenstudio.com"
            className="text-cream text-lg hover:text-terracotta transition-colors duration-300"
          >
            hello@lumenstudio.com
          </a>
        </div>

        {/* Phone */}
        <div>
          <div className="flex items-center gap-3 mb-4">
            <Phone className="w-4 h-4 text-terracotta" />
            <p className="text-xs uppercase tracking-[0.2em] text-cream/50 font-medium">
              Phone
            </p>
          </div>
          <a
            href="tel:+34900123456"
            className="text-cream text-lg hover:text-terracotta transition-colors duration-300"
          >
            +34 900 123 456
          </a>
        </div>

        {/* Location */}
        <div>
          <div className="flex items-center gap-3 mb-4">
            <MapPin className="w-4 h-4 text-terracotta" />
            <p className="text-xs uppercase tracking-[0.2em] text-cream/50 font-medium">
              Studio
            </p>
          </div>
          <p className="text-cream text-lg">
            Calle de Alcalá 45, Madrid
          </p>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="max-w-7xl mx-auto w-full mt-24 pt-8 border-t border-cream/10 flex flex-col md:flex-row items-center justify-between gap-6">
        <p className="text-cream/40 text-sm">
          LUMEN &copy; 2026. All rights reserved.
        </p>

        <div className="flex items-center gap-6">
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-cream/40 hover:text-cream transition-colors duration-300"
          >
            <Instagram className="w-5 h-5" />
          </a>
          <a
            href="#"
            className="text-cream/40 text-sm hover:text-cream transition-colors duration-300"
          >
            Privacy Policy
          </a>
          <a
            href="#"
            className="text-cream/40 text-sm hover:text-cream transition-colors duration-300"
          >
            Terms
          </a>
        </div>
      </div>
    </footer>
  )
}
