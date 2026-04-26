import { useEffect, useRef } from 'react'
import gsap from 'gsap'

const headlineLines = ['WE CAPTURE', 'WHAT LIGHT', 'REMEMBERS']

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null)
  const textRefs = useRef<(HTMLDivElement | null)[]>([])
  const scrollIndicatorRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Staggered text reveal animation
      textRefs.current.forEach((el, i) => {
        if (!el) return
        const chars = el.querySelectorAll('.char')
        gsap.fromTo(
          chars,
          { y: '100%', opacity: 0 },
          {
            y: '0%',
            opacity: 1,
            duration: 1.2,
            ease: 'power4.out',
            stagger: 0.05,
            delay: 0.8 + i * 0.15,
          }
        )
      })

      // Scroll indicator animation
      if (scrollIndicatorRef.current) {
        gsap.fromTo(
          scrollIndicatorRef.current,
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 1, delay: 2.5, ease: 'power2.out' }
        )
      }
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen w-full flex flex-col items-center justify-center overflow-hidden"
    >
      {/* Background video */}
      <div className="absolute inset-0 z-0">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="w-full h-full object-cover"
        >
          <source src="/assets/vid_studio_reel.mp4" type="video/mp4" />
        </video>
        {/* Warm overlay + halation effect via CSS */}
        <div
          className="absolute inset-0 bg-gradient-to-b from-cream/30 via-cream/10 to-cream/60"
          style={{
            mixBlendMode: 'multiply',
          }}
        />
        {/* Warm tint overlay */}
        <div
          className="absolute inset-0"
          style={{
            background: 'linear-gradient(135deg, rgba(244,239,230,0.4) 0%, rgba(201,74,62,0.08) 50%, rgba(244,239,230,0.5) 100%)',
          }}
        />
      </div>

      {/* Hero text */}
      <div className="relative z-10 text-center px-4">
        {headlineLines.map((line, i) => (
          <div
            key={i}
            ref={(el) => { textRefs.current[i] = el }}
            className="overflow-hidden"
          >
            <h1
              className="font-serif text-[12vw] md:text-[7vw] leading-[0.95] tracking-tight text-charcoal"
              style={{ textShadow: '0 4px 30px rgba(244, 239, 230, 0.5)' }}
            >
              {line.split('').map((char, j) => (
                <span
                  key={j}
                  className="char inline-block"
                  style={{ display: char === ' ' ? 'inline' : 'inline-block' }}
                >
                  {char === ' ' ? '\u00A0' : char}
                </span>
              ))}
            </h1>
          </div>
        ))}
      </div>

      {/* Subtitle */}
      <div className="relative z-10 mt-8 md:mt-12">
        <p className="text-sm md:text-base uppercase tracking-[0.3em] text-charcoal/70 font-medium">
          Estudio de Fotografía — Madrid
        </p>
      </div>

      {/* Scroll indicator */}
      <div
        ref={scrollIndicatorRef}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-3"
      >
        <span className="text-[11px] uppercase tracking-[0.2em] text-charcoal/50">
          Scroll
        </span>
        <div className="w-px h-12 bg-charcoal/20 relative overflow-hidden">
          <div
            className="absolute top-0 left-0 w-full bg-charcoal/60"
            style={{
              height: '100%',
              animation: 'scrollPulse 2s ease-in-out infinite',
            }}
          />
        </div>
      </div>
    </section>
  )
}
