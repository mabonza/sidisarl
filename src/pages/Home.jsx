import React from 'react'
import { Link } from 'react-router-dom'
import { useScrollReveal, useStaggerReveal } from '../hooks/useScrollReveal'
import { useCounter } from '../hooks/useCounter'
import { useLanguage } from '../contexts/LanguageContext'
import GalleryCarousel from '../components/GalleryCarousel'
import './Home.css'

const partners = [
  { name: 'BECOGEC',                      logo: '/partners/BECOGEC.webp' },
  { name: 'Engineers & Planners',         logo: '/partners/EngPlanners.webp' },
  { name: 'Havas',                        logo: '/partners/Havas.webp' },
  { name: 'Ministère des Infrastructures',logo: '/partners/logo-ITP.webp' },
  { name: 'Ministère des Transports',     logo: '/partners/Ministere-des-transport.webp' },
  { name: 'Varun Beverages',              logo: '/partners/Varun-Beverages.webp' },
  { name: 'BECOGEC',                      logo: '/partners/BECOGEC.webp' },
  { name: 'Engineers & Planners',         logo: '/partners/EngPlanners.webp' },
  { name: 'Havas',                        logo: '/partners/Havas.webp' },
  { name: 'Ministère des Infrastructures',logo: '/partners/logo-ITP.webp' },
  { name: 'Ministère des Transports',     logo: '/partners/Ministere-des-transport.webp' },
  { name: 'Varun Beverages',              logo: '/partners/Varun-Beverages.webp' },
]

const statValues = [
  { value: 10,  suffix: '+' },
  { value: 200, suffix: '+' },
  { value: 50,  suffix: '+' },
  { value: 8,   suffix: ''  },
]

function StatCounter({ value, suffix, label }) {
  const [count, ref] = useCounter(value)
  return (
    <div className="stat-item" ref={ref}>
      <div className="stat-item__value">{count}{suffix}</div>
      <div className="stat-item__label">{label}</div>
    </div>
  )
}

export default function Home() {
  const { translations } = useLanguage()
  const h = translations.home
  const s = translations.services

  const servicesRef    = useStaggerReveal(s.items.length)
  const whyRef         = useStaggerReveal(h.why.length)
  const whyImageRef    = useScrollReveal()
  const sectionHeadRef = useScrollReveal()
  const ctaRef         = useScrollReveal()
  const careersBandRef = useScrollReveal()
  const partnersRef    = useScrollReveal()

  return (
    <main>
      {/* Hero */}
      <section className="home-hero">
        <div className="home-hero__bg" />
        <div className="home-hero__overlay" />
        <div className="container home-hero__content">
          <p className="home-hero__eyebrow">{h.eyebrow}</p>
          <h1 className="home-hero__title">
            {h.title1}<span>{h.titleAccent}</span>{h.title2}
          </h1>
          <p className="home-hero__sub">{h.sub}</p>
          <div className="home-hero__cta">
            <Link to="/services" className="btn btn-primary btn-lg">{h.cta1}</Link>
            <Link to="/careers"  className="btn btn-hero-outline btn-lg">{h.cta2}</Link>
          </div>
        </div>
        <a href="#services" className="home-hero__scroll-hint" aria-label="Scroll down">
          <span />
        </a>
      </section>

      {/* Stats */}
      <section className="stats-bar">
        <div className="container stats-bar__inner">
          {statValues.map((sv, i) => (
            <StatCounter key={i} value={sv.value} suffix={sv.suffix} label={h.stats[i]} />
          ))}
        </div>
      </section>

      {/* Partners */}
      <section className="partners-section">
        <div className="container partners-header reveal-up" ref={partnersRef}>
          <span className="partners-label">{h.partnersLabel}</span>
          <h2 className="partners-title">{h.partnersTitle}</h2>
        </div>
        <div className="partners-track-wrap">
          <div className="partners-track">
            {partners.map((p, i) => (
              <div key={i} className="partner-card">
                <img src={p.logo} alt={p.name} loading="lazy" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery */}
      <GalleryCarousel />

      {/* Services */}
      <section className="section" id="services">
        <div className="container">
          <div className="section-header reveal-up" ref={sectionHeadRef}>
            <p className="section-eyebrow">{h.servicesEyebrow}</p>
            <h2 className="section-title">{h.servicesTitle}</h2>
            <p className="section-subtitle">{h.servicesSub}</p>
          </div>
          <div className="home-services-grid stagger-parent" ref={servicesRef}>
            {s.items.map((svc) => (
              <div
                key={svc.title}
                className="home-service-card reveal-up"
                style={{ backgroundImage: `url('${svc.img}')` }}
              >
                <div className="home-service-card__overlay" />
                <div className="home-service-card__body">
                  <div className="home-service-card__icon-wrap">
                    <span>{svc.icon}</span>
                  </div>
                  <h3>{svc.title}</h3>
                  <p>{svc.desc}</p>
                </div>
                <div className="home-service-card__hover-bar" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why SIDI */}
      <section className="why-section">
        <div className="container why-section__inner">
          <div className="why-section__image reveal-left" ref={whyImageRef}>
            <img src="/img_37-1.webp" alt="SIDI SARL team on site" loading="lazy" />
            <div className="why-section__image-badge">
              <strong>{h.whyBadge1}</strong>
              <span>{h.whyBadge2}</span>
            </div>
          </div>
          <div className="why-section__text">
            <p className="section-eyebrow">{h.whyEyebrow}</p>
            <h2 className="section-title">{h.whyTitle1}<br />{h.whyTitle2}</h2>
            <p className="why-section__lead">{h.whyLead}</p>
            <div className="why-grid stagger-parent" ref={whyRef}>
              {h.why.map((w) => (
                <div key={w.title} className="why-item reveal-up">
                  <div className="why-item__icon">{w.icon}</div>
                  <div>
                    <h4>{w.title}</h4>
                    <p>{w.desc}</p>
                  </div>
                </div>
              ))}
            </div>
            <Link to="/services" className="btn btn-primary btn-lg" style={{ marginTop: 32 }}>
              {h.viewAllServices}
            </Link>
          </div>
        </div>
      </section>

      {/* Careers band */}
      <section className="careers-band">
        <div className="careers-band__bg" />
        <div className="careers-band__overlay" />
        <div className="container careers-band__content reveal-up" ref={careersBandRef}>
          <p className="section-eyebrow" style={{ color: 'var(--green)' }}>{h.hiringEyebrow}</p>
          <h2>{h.hiringTitle1}<br />{h.hiringTitle2} <span>{h.hiringTitle3}</span></h2>
          <p>{h.hiringDesc}</p>
          <Link to="/careers" className="btn btn-primary btn-lg">{h.hiringBtn}</Link>
        </div>
      </section>

      {/* CTA */}
      <section className="home-cta-band reveal-up" ref={ctaRef}>
        <div className="container">
          <h2>{h.ctaTitle}</h2>
          <p>{h.ctaDesc}</p>
          <div className="home-cta-band__btns">
            <Link to="/contact" className="btn btn-primary btn-lg">{h.ctaBtn1}</Link>
            <Link to="/services" className="btn btn-outline btn-lg">{h.ctaBtn2}</Link>
          </div>
        </div>
      </section>
    </main>
  )
}
