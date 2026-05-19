import React from 'react'
import { Link } from 'react-router-dom'
import { useLanguage } from '../contexts/LanguageContext'
import './Footer.css'

export default function Footer() {
  const { t, translations } = useLanguage()
  const f = translations.footer
  const n = translations.nav

  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <Link to="/">
            <img src="/main-logo.png" alt="SIDI SARL" className="footer__logo-img" />
          </Link>
          <p>{f.desc}</p>
          <div className="footer__socials">
            <a href="https://www.linkedin.com/company/113309122" target="_blank" rel="noreferrer" aria-label="LinkedIn">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>
            </a>
            <a href="https://www.instagram.com/sidisarl/" target="_blank" rel="noreferrer" aria-label="Instagram">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
            </a>
          </div>
        </div>

        <div className="footer__col">
          <h4>{f.quickLinks}</h4>
          <Link to="/">{n.home}</Link>
          <Link to="/services">{n.services}</Link>
          <Link to="/careers">{n.careers}</Link>
          <Link to="/contact">{n.contact}</Link>
        </div>

        <div className="footer__col">
          <h4>{f.ourServices}</h4>
          {f.services.map((s) => <span key={s}>{s}</span>)}
        </div>

        <div className="footer__col">
          <h4>{f.contact}</h4>
          <a href="mailto:info@sidisarl.com">info@sidisarl.com</a>
          <a href="tel:+243980055555">+243 980 055 555</a>
          <span>{f.hours}</span>
          <span>{f.location}</span>
        </div>
      </div>

      <div className="footer__bottom">
        <div className="container">
          <p>&copy; {new Date().getFullYear()} SIDI SARL. {f.rights}</p>
          <Link to="/admin/careers" className="footer__admin-link">Admin</Link>
        </div>
      </div>
    </footer>
  )
}
