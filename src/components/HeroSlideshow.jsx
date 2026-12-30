import { useEffect, useState } from 'react'

const INTERVAL = 5200

export default function HeroSlideshow({ slides }) {
  const [index, setIndex] = useState(0)
  const [reduceMotion, setReduceMotion] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    const onChange = () => setReduceMotion(mediaQuery.matches)
    mediaQuery.addEventListener('change', onChange)
    return () => mediaQuery.removeEventListener('change', onChange)
  }, [])

  useEffect(() => {
    if (reduceMotion || slides.length < 2) {
      return undefined
    }

    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % slides.length)
    }, INTERVAL)

    return () => window.clearInterval(timer)
  }, [reduceMotion, slides.length])

  return (
    <div className="hero-media">
      {slides.map((slide, slideIndex) => (
        <img
          key={slide.src}
          className={`hero-photo-bg ${slideIndex === index ? 'is-active' : ''}`}
          src={slide.src}
          alt={slide.alt}
        />
      ))}
      <div className="hero-overlay" />
    </div>
  )
}
