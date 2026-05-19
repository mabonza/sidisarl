import React from 'react'
import { useStaggerReveal, useScrollReveal } from '../hooks/useScrollReveal'
import { useLanguage } from '../contexts/LanguageContext'
import './Services.css'

export default function Services() {
  const { translations } = useLanguage()
  const s = translations.services

  const gridRef   = useStaggerReveal(s.items.length)
  const headerRef = useScrollReveal()

  return (
    <main>
      <section className="services-hero">
        <div className="services-hero__bg" />
        <div className="services-hero__overlay" />
        <div className="container services-hero__content">
          <p className="services-hero__eyebrow">{s.eyebrow}</p>
          <h1>{s.title}</h1>
          <p>{s.sub}</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="services-header reveal-up" ref={headerRef}>
            <p className="section-eyebrow">{s.headerEyebrow}</p>
            <h2 className="section-title">{s.headerTitle}</h2>
            <p className="section-subtitle">{s.headerSub}</p>
          </div>

          <div className="services-grid stagger-parent" ref={gridRef}>
            {s.items.map((svc) => (
              <div
                key={svc.title}
                className="service-card reveal-up"
                style={{ backgroundImage: `url('${svc.img}')` }}
              >
                <div className="service-card__overlay" />
                <div className="service-card__body">
                  <div className="service-card__icon">{svc.icon}</div>
                  <h3>{svc.title}</h3>
                  <p>{svc.desc}</p>
                </div>
                <div className="service-card__bar" />
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
