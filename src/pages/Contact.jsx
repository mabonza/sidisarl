import React, { useState } from 'react'
import { useLanguage } from '../contexts/LanguageContext'
import './Contact.css'

export default function Contact() {
  const [sent, setSent] = useState(false)
  const { translations } = useLanguage()
  const c = translations.contact

  function handleSubmit(e) {
    e.preventDefault()
    setSent(true)
  }

  return (
    <main>
      <section className="contact-hero">
        <div className="contact-hero__bg" />
        <div className="contact-hero__overlay" />
        <div className="container contact-hero__content">
          <p className="contact-hero__eyebrow">{c.eyebrow}</p>
          <h1>{c.title1} <span>{c.titleAccent}</span></h1>
          <p>{c.sub}</p>
        </div>
      </section>

      <section className="section">
        <div className="container contact-layout">
          <div className="contact-image-col">
            <div className="contact-image-wrap">
              <img src="/img_10-4.webp" alt="SIDI SARL office" />
              <div className="contact-info-card">
                <div className="contact-info-item">
                  <span className="contact-info-icon">📍</span>
                  <div>
                    <strong>{c.office}</strong>
                    <p>{c.location}</p>
                  </div>
                </div>
                <div className="contact-info-item">
                  <span className="contact-info-icon">📞</span>
                  <div>
                    <strong>{c.phone}</strong>
                    <p>+243 980 055 555</p>
                  </div>
                </div>
                <div className="contact-info-item">
                  <span className="contact-info-icon">✉️</span>
                  <div>
                    <strong>{c.email}</strong>
                    <p>info@sidisarl.com</p>
                  </div>
                </div>
                <div className="contact-info-item">
                  <span className="contact-info-icon">🕐</span>
                  <div>
                    <strong>{c.hours}</strong>
                    <p>{c.hoursVal}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="contact-form-col">
            {sent ? (
              <div className="contact-success">
                <div className="contact-success__icon">🎉</div>
                <h2>{c.successTitle}</h2>
                <p>{c.successMsg}</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="card contact-form">
                <h2>{c.formTitle}</h2>
                <p className="contact-form__sub">{c.formSub}</p>

                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label">{c.fullName} <span>*</span></label>
                    <input required className="form-input" placeholder={c.namePlaceholder} />
                  </div>
                  <div className="form-group">
                    <label className="form-label">{c.emailLabel} <span>*</span></label>
                    <input required type="email" className="form-input" placeholder={c.emailPlaceholder} />
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">{c.subject}</label>
                  <input className="form-input" placeholder={c.subjectPlaceholder} />
                </div>

                <div className="form-group">
                  <label className="form-label">{c.message} <span>*</span></label>
                  <textarea required className="form-textarea" rows={5} placeholder={c.messagePlaceholder} />
                </div>

                <button type="submit" className="btn btn-primary btn-lg" style={{ width: '100%' }}>
                  {c.send}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </main>
  )
}
