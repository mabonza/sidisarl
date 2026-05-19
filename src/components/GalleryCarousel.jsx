import React, { useState, useEffect, useCallback } from 'react'
import { useLanguage } from '../contexts/LanguageContext'
import './GalleryCarousel.css'

export default function GalleryCarousel() {
  const { translations } = useLanguage()
  const g = translations.gallery
  const slides = g.slides

  const [active, setActive]     = useState(0)
  const [animDir, setAnimDir]   = useState('next')
  const [transitioning, setTransitioning] = useState(false)

  const goTo = useCallback((idx, dir = 'next') => {
    if (transitioning) return
    setAnimDir(dir)
    setTransitioning(true)
    setTimeout(() => {
      setActive(idx)
      setTransitioning(false)
    }, 380)
  }, [transitioning])

  const next = useCallback(() => {
    goTo((active + 1) % slides.length, 'next')
  }, [active, goTo, slides.length])

  const prev = useCallback(() => {
    goTo((active - 1 + slides.length) % slides.length, 'prev')
  }, [active, goTo, slides.length])

  useEffect(() => {
    const id = setInterval(next, 5000)
    return () => clearInterval(id)
  }, [next])

  // Reset active index if slides change length (e.g. language switch)
  useEffect(() => {
    setActive(0)
  }, [slides.length])

  const thumbnails = [
    (active + 1) % slides.length,
    (active + 2) % slides.length,
    (active + 3) % slides.length,
  ]

  return (
    <section className="gallery-section">
      {/* Header */}
      <div className="gallery-header">
        <span className="gallery-header__line" />
        <p className="gallery-header__title">
          <span>{g.heading1}</span> {g.heading2}
        </p>
        <span className="gallery-header__line" />
      </div>

      {/* Main stage */}
      <div className="gallery-stage">

        {/* Left panel — label */}
        <div className="gallery-panel">
          <div
            className="gallery-panel__bg"
            style={{ backgroundImage: `url('${slides[active].img}')` }}
          />
          <div className="gallery-panel__overlay" />
          <div className="gallery-panel__content">
            <span className="gallery-panel__category">{slides[active].category}</span>
            <div className="gallery-panel__label">{slides[active].label}</div>
            <div className="gallery-panel__controls">
              <button onClick={prev} className="gallery-btn" aria-label="Previous">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="15 18 9 12 15 6"/></svg>
              </button>
              <div className="gallery-dots">
                {slides.map((_, i) => (
                  <button
                    key={i}
                    className={`gallery-dot${i === active ? ' gallery-dot--active' : ''}`}
                    onClick={() => goTo(i, i > active ? 'next' : 'prev')}
                    aria-label={`Slide ${i + 1}`}
                  />
                ))}
              </div>
              <button onClick={next} className="gallery-btn" aria-label="Next">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6"/></svg>
              </button>
            </div>
          </div>
        </div>

        {/* Featured image */}
        <div className="gallery-featured">
          <img
            key={active}
            src={slides[active].img}
            alt={slides[active].label}
            className={`gallery-featured__img ${transitioning ? `gallery-exit-${animDir}` : 'gallery-enter'}`}
          />
          <div className="gallery-featured__caption">
            <span>{slides[active].category}</span>
          </div>
        </div>

        {/* Thumbnails */}
        <div className="gallery-thumbs">
          {thumbnails.map((idx) => (
            <div
              key={idx}
              className={`gallery-thumb${idx === active ? ' gallery-thumb--active' : ''}`}
              onClick={() => goTo(idx, 'next')}
            >
              <img src={slides[idx].img} alt={slides[idx].label} loading="lazy" />
              <div className="gallery-thumb__overlay" />
              <span className="gallery-thumb__label">{slides[idx].category}</span>
            </div>
          ))}
        </div>

      </div>

      {/* Progress bar */}
      <div className="gallery-progress">
        <div className="gallery-progress__fill" key={active} />
      </div>
    </section>
  )
}
