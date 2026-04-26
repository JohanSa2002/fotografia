import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const archiveImages = [
  { src: '/assets/img_portrait_1.jpg', title: 'Crimson Silk', category: 'Editorial' },
  { src: '/assets/img_portrait_2.jpg', title: 'Timeless', category: 'Portrait' },
  { src: '/assets/img_portrait_3.jpg', title: 'Golden Hour', category: 'Lifestyle' },
  { src: '/assets/img_studio_setup.jpg', title: 'The Space', category: 'Studio' },
]

export default function Archive() {
  const sectionRef = useRef<HTMLElement>(null)
  const headingRef = useRef<HTMLDivElement>(null)
  const gridRef = useRef<HTMLDivElement>(null)
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Heading reveal
      if (headingRef.current) {
        gsap.fromTo(
          headingRef.current,
          { y: 60, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: headingRef.current,
              start: 'top 85%',
              toggleActions: 'play none none reverse',
            },
          }
        )
      }

      // Grid items stagger reveal
      const items = gridRef.current?.querySelectorAll('.archive-item')
      if (items) {
        gsap.fromTo(
          items,
          { y: 80, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            ease: 'power3.out',
            stagger: 0.15,
            scrollTrigger: {
              trigger: gridRef.current,
              start: 'top 80%',
              toggleActions: 'play none none reverse',
            },
          }
        )
      }
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      id="archive"
      ref={sectionRef}
      className="bg-charcoal py-32 md:py-48 px-8 md:px-16"
    >
      {/* Section header */}
      <div ref={headingRef} className="max-w-7xl mx-auto mb-20 md:mb-32">
        <p className="text-xs uppercase tracking-[0.3em] text-cream/40 font-medium mb-6">
          Selected Work
        </p>
        <h2 className="font-serif text-[8vw] md:text-[5vw] leading-[1.05] tracking-tight text-cream max-w-4xl">
          The Archive
        </h2>
      </div>

      {/* Image grid */}
      <div
        ref={gridRef}
        className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8"
      >
        {archiveImages.map((img, i) => (
          <div
            key={i}
            className="archive-item relative group cursor-pointer"
            onMouseEnter={() => setHoveredIndex(i)}
            onMouseLeave={() => setHoveredIndex(null)}
          >
            <div className="relative overflow-hidden rounded-xl aspect-[4/3]">
              {/* Image */}
              <img
                src={img.src}
                alt={img.title}
                className={`w-full h-full object-cover transition-all duration-700 ease-out ${
                  hoveredIndex !== null && hoveredIndex !== i
                    ? 'grayscale opacity-40 scale-100'
                    : hoveredIndex === i
                    ? 'grayscale-0 opacity-100 scale-105'
                    : 'grayscale opacity-60 scale-100'
                }`}
              />

              {/* Warm halation effect on hover */}
              <div
                className={`absolute inset-0 transition-opacity duration-500 ${
                  hoveredIndex === i ? 'opacity-100' : 'opacity-0'
                }`}
                style={{
                  background: 'radial-gradient(circle at center, rgba(201,74,62,0.15) 0%, transparent 70%)',
                  mixBlendMode: 'screen',
                }}
              />

              {/* Border expansion */}
              <div
                className={`absolute inset-0 border-2 rounded-xl transition-all duration-500 ${
                  hoveredIndex === i
                    ? 'border-terracotta opacity-100 scale-100'
                    : 'border-transparent opacity-0 scale-95'
                }`}
              />

              {/* Info overlay */}
              <div
                className={`absolute bottom-0 left-0 right-0 p-6 md:p-8 transition-all duration-500 ${
                  hoveredIndex === i ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                }`}
              >
                <p className="text-xs uppercase tracking-[0.2em] text-cream/60 font-medium mb-2">
                  {img.category}
                </p>
                <h3 className="font-serif text-2xl md:text-3xl text-cream">
                  {img.title}
                </h3>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* View all button */}
      <div className="max-w-7xl mx-auto mt-16 md:mt-24 text-center">
        <button className="inline-flex items-center gap-3 border border-cream/30 text-cream px-8 py-4 rounded-full text-sm uppercase tracking-wider font-medium hover:bg-cream hover:text-charcoal transition-all duration-300">
          <span>View All Projects</span>
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
          </svg>
        </button>
      </div>
    </section>
  )
}
