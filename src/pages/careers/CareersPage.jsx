import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { getActiveJobs } from '../../services/jobsService'
import { useStaggerReveal } from '../../hooks/useScrollReveal'
import { useLanguage } from '../../contexts/LanguageContext'
import './Careers.css'

function formatDate(ts, locale) {
  if (!ts) return '—'
  const d = ts.toDate ? ts.toDate() : new Date(ts)
  return d.toLocaleDateString(locale, { day: 'numeric', month: 'long', year: 'numeric' })
}

function JobCard({ job, index, c, locale }) {
  return (
    <div className="job-card card reveal-up" style={{ transitionDelay: `${index * 80}ms` }}>
      <div className="job-card__header">
        <div>
          <h3 className="job-card__title">{job.title}</h3>
          <div className="job-card__meta">
            <span><span className="job-card__meta-icon">📍</span>{job.location}</span>
            <span><span className="job-card__meta-icon">🏢</span>{job.department}</span>
          </div>
        </div>
        <span className="badge badge-green">{job.employmentType}</span>
      </div>
      <p className="job-card__desc">{job.shortDescription}</p>
      <div className="job-card__footer">
        <span className="job-card__closing">
          {c.closes} <strong>{formatDate(job.closingDate, locale)}</strong>
        </span>
        <Link to={`/careers/${job.id}`} className="btn btn-primary btn-sm">
          {c.viewDetails}
        </Link>
      </div>
    </div>
  )
}

export default function CareersPage() {
  const [jobs, setJobs]       = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError]     = useState('')
  const listRef = useStaggerReveal(jobs.length)
  const { translations, lang } = useLanguage()
  const c = translations.careers
  const locale = lang === 'fr' ? 'fr-FR' : 'en-US'

  useEffect(() => {
    getActiveJobs()
      .then(setJobs)
      .catch(() => setError(c.error))
      .finally(() => setLoading(false))
  }, [])

  return (
    <main>
      <section className="careers-hero">
        <div className="careers-hero__bg" />
        <div className="careers-hero__overlay" />
        <div className="container careers-hero__content">
          <p className="careers-hero__eyebrow">{c.eyebrow}</p>
          <h1>{c.title1} <span>{c.titleAccent}</span></h1>
          <p>{c.sub}</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="careers-section-header">
            <div>
              <h2 className="section-title">{c.openPositions}</h2>
              <p className="section-subtitle">{c.openSub}</p>
            </div>
            {!loading && jobs.length > 0 && (
              <span className="careers-count">
                {jobs.length} {jobs.length === 1 ? c.available1 : c.available2}
              </span>
            )}
          </div>

          {loading && (
            <div className="loading-page">
              <div className="careers-loader">
                <span className="spinner spinner-dark" />
                <p>{c.loading}</p>
              </div>
            </div>
          )}

          {error && <div className="alert alert-error">{error}</div>}

          {!loading && !error && jobs.length === 0 && (
            <div className="careers-empty">
              <div className="careers-empty__icon">📋</div>
              <h3>{c.emptyTitle}</h3>
              <p>
                {c.emptyDesc}{' '}
                <a href="mailto:careers@sidisarl.com">careers@sidisarl.com</a>.
              </p>
            </div>
          )}

          {!loading && jobs.length > 0 && (
            <div className="jobs-list stagger-parent" ref={listRef}>
              {jobs.map((job, i) => (
                <JobCard key={job.id} job={job} index={i} c={c} locale={locale} />
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="careers-cta">
        <div className="container">
          <div className="careers-cta__inner">
            <div className="careers-cta__icon">✉️</div>
            <h2>{c.ctaTitle}</h2>
            <p>
              {c.ctaDesc}{' '}
              <a href="mailto:careers@sidisarl.com">careers@sidisarl.com</a>{' '}
              {c.ctaDesc2}
            </p>
          </div>
        </div>
      </section>
    </main>
  )
}
