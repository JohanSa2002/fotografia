import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const slides = [
  { src: '/assets/img_portrait_1.jpg', alt: 'Editorial Portrait' },
  { src: '/assets/img_portrait_2.jpg', alt: 'Fine Art Portrait' },
  { src: '/assets/img_portrait_3.jpg', alt: 'Street Portrait' },
]

export default function Showcase() {
  const sectionRef = useRef<HTMLElement>(null)
  const stickyRef = useRef<HTMLDivElement>(null)
  const imagesRef = useRef<(HTMLDivElement | null)[]>([])
  const progressRef = useRef(0)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 1,
          pin: stickyRef.current,
          onUpdate: (self) => {
            progressRef.current = self.progress
          },
        },
      })

      // Image transitions
      imagesRef.current.forEach((img, i) => {
        if (!img) return
        if (i === 0) {
          gsap.set(img, { opacity: 1, scale: 1 })
        } else {
          gsap.set(img, { opacity: 0, scale: 1.15 })
          tl.to(
            img,
            {
              opacity: 1,
              scale: 1,
              duration: 0.3,
              ease: 'power2.out',
            },
            i * 0.33
          )
        }
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      id="showcase"
      ref={sectionRef}
      className="relative h-[300vh]"
    >
      <div
        ref={stickyRef}
        className="h-screen w-full overflow-hidden relative"
      >
        {/* Background images */}
        {slides.map((slide, i) => (
          <div
            key={i}
            ref={(el) => { imagesRef.current[i] = el }}
            className="absolute inset-0"
          >
            <img
              src={slide.src}
              alt={slide.alt}
              className="w-full h-full object-cover"
              style={{
                filter: 'contrast(1.05) saturate(0.95)',
              }}
            />
            {/* Warm overlay */}
            <div
              className="absolute inset-0"
              style={{
                background: 'linear-gradient(to bottom, rgba(244,239,230,0.15) 0%, rgba(27,27,27,0.3) 100%)',
              }}
            />
          </div>
        ))}

        {/* Overlay text with mix-blend-mode */}
        <div className="absolute inset-0 flex items-center justify-center z-10 pointer-events-none">
          <h2
            className="font-serif text-[15vw] md:text-[10vw] text-cream mix-blend-difference tracking-tight"
          >
            STORIES
          </h2>
        </div>

        {/* Slide counter */}
        <div className="absolute bottom-10 left-8 md:left-16 z-10">
          <div className="flex items-center gap-4">
            {slides.map((_, i) => (
              <div
                key={i}
                className="w-12 h-px bg-cream/40 relative overflow-hidden"
              >
                <div
                  className="absolute top-0 left-0 h-full bg-terracotta transition-all duration-300"
                  style={{
                    width: progressRef.current >= i / slides.length ? '100%' : '0%',
                  }}
                />
              </div>
            ))}
          </div>
        </div>

        {/* Side label */}
        <div className="absolute right-8 md:right-16 bottom-10 z-10">
          <p className="text-cream/60 text-xs uppercase tracking-[0.3em] font-medium">
            Selected Work
          </p>
        </div>
      </div>
    </section>
  )
}
