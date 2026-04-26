import { useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Navigation from './sections/Navigation'
import Hero from './sections/Hero'
import Showcase from './sections/Showcase'
import Services from './sections/Services'
import Archive from './sections/Archive'
import Footer from './sections/Footer'

gsap.registerPlugin(ScrollTrigger)

function App() {
  useEffect(() => {
    // Initialize smooth scroll behavior
    const ctx = gsap.context(() => {
      ScrollTrigger.refresh()
    })

    return () => ctx.revert()
  }, [])

  return (
    <div className="relative">
      {/* Film grain overlay */}
      <div className="grain-overlay" aria-hidden="true" />

      <Navigation />
      <main>
        <Hero />
        <Showcase />
        <Services />
        <Archive />
      </main>
      <Footer />
    </div>
  )
}

export default App