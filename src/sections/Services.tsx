import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const services = [
  {
    title: 'Editorial',
    description: 'Fashion campaigns, magazine editorials, and brand storytelling. We create visual narratives that define cultural moments.',
    image: '/assets/img_studio_setup.jpg',
  },
  {
    title: 'Portraits',
    description: 'From corporate headshots to artistic fine art portraits. Every face tells a story worth capturing with intention.',
    image: '/assets/img_portrait_2.jpg',
  },
  {
    title: 'Campaigns',
    description: 'Full-service commercial photography for brands that demand excellence. Concept to final delivery.',
    image: '/assets/img_portrait_1.jpg',
  },
]

export default function Services() {
  const sectionRef = useRef<HTMLElement>(null)
  const headingRef = useRef<HTMLHeadingElement>(null)
  const itemRefs = useRef<(HTMLDivElement | null)[]>([])
  const imageRefs = useRef<(HTMLDivElement | null)[]>([])

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Heading reveal
      if (headingRef.current) {
        gsap.fromTo(
          headingRef.current,
          { y: 80, opacity: 0 },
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

      // Service items with parallax image reveal
      itemRefs.current.forEach((item, i) => {
        if (!item) return
        const image = imageRefs.current[i]

        gsap.fromTo(
          item,
          { y: 60, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: item,
              start: 'top 85%',
              toggleActions: 'play none none reverse',
            },
          }
        )

        // Parallax for image
        if (image) {
          gsap.fromTo(
            image,
            { y: 40, scale: 1.15 },
            {
              y: -40,
              scale: 1,
              ease: 'none',
              scrollTrigger: {
                trigger: item,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 1,
              },
            }
          )

          // Clip-path reveal
          gsap.fromTo(
            image,
            { clipPath: 'polygon(0 100%, 100% 100%, 100% 100%, 0% 100%)' },
            {
              clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0% 100%)',
              duration: 1.2,
              ease: 'power3.inOut',
              scrollTrigger: {
                trigger: item,
                start: 'top 75%',
                toggleActions: 'play none none reverse',
              },
            }
          )
        }
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      id="services"
      ref={sectionRef}
      className="bg-cream py-32 md:py-48 px-8 md:px-16"
    >
      {/* Section header */}
      <div className="max-w-7xl mx-auto mb-24 md:mb-40">
        <p className="text-xs uppercase tracking-[0.3em] text-charcoal/50 font-medium mb-6">
          What We Do
        </p>
        <h2
          ref={headingRef}
          className="font-serif text-[8vw] md:text-[5vw] leading-[1.05] tracking-tight text-charcoal max-w-4xl"
        >
          Crafting images that outlive trends
        </h2>
      </div>

      {/* Service items */}
      <div className="max-w-7xl mx-auto space-y-32 md:space-y-48">
        {services.map((service, i) => (
          <div
            key={service.title}
            ref={(el) => { itemRefs.current[i] = el }}
            className={`grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20 items-center ${
              i % 2 === 1 ? 'md:direction-rtl' : ''
            }`}
          >
            {/* Text content */}
            <div className={`${i % 2 === 1 ? 'md:order-2' : ''}`}>
              <span className="text-terracotta text-sm font-medium uppercase tracking-wider">
                0{i + 1}
              </span>
              <h3 className="font-serif text-[6vw] md:text-[3.5vw] leading-[1.1] tracking-tight text-charcoal mt-4 mb-6">
                {service.title}
              </h3>
              <p className="text-charcoal/70 text-base md:text-lg leading-relaxed max-w-md">
                {service.description}
              </p>
              <button className="mt-8 group flex items-center gap-3 text-charcoal text-sm uppercase tracking-wider font-medium hover:text-terracotta transition-colors duration-300">
                <span>Learn More</span>
                <svg
                  className="w-4 h-4 transform group-hover:translate-x-1 transition-transform duration-300"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17 8l4 4m0 0l-4 4m4-4H3"
                  />
                </svg>
              </button>
            </div>

            {/* Image */}
            <div
              className={`${i % 2 === 1 ? 'md:order-1' : ''} overflow-hidden rounded-xl`}
            >
              <div
                ref={(el) => { imageRefs.current[i] = el }}
                className="aspect-[4/5] w-full"
              >
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
