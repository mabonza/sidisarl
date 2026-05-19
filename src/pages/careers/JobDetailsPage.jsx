import React, { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { getJob } from '../../services/jobsService'
import { useLanguage } from '../../contexts/LanguageContext'
import './Careers.css'

function formatDate(ts, locale) {
  if (!ts) return '—'
  const d = ts.toDate ? ts.toDate() : new Date(ts)
  return d.toLocaleDateString(locale, { day: 'numeric', month: 'long', year: 'numeric' })
}

function ShareBar({ title, description }) {
  const [copied, setCopied] = useState(false)
  const url = window.location.href
  const text = `${title} — SIDI SARL\n${description}`

  function share(platform) {
    const encodedUrl  = encodeURIComponent(url)
    const encodedText = encodeURIComponent(text)
    const links = {
      linkedin:  `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`,
      twitter:   `https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodeURIComponent(title + ' — SIDI SARL')}`,
      facebook:  `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`,
      whatsapp:  `https://wa.me/?text=${encodeURIComponent(title + ' — SIDI SARL\n' + url)}`,
    }
    window.open(links[platform], '_blank', 'noopener,noreferrer,width=600,height=500')
  }

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(url)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // fallback for older browsers
      const el = document.createElement('input')
      el.value = url
      document.body.appendChild(el)
      el.select()
      document.execCommand('copy')
      document.body.removeChild(el)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  async function nativeShare() {
    try {
      await navigator.share({ title, text: description, url })
    } catch { /* user cancelled */ }
  }

  return (
    <div className="share-bar">
      <span className="share-bar__label">Share this job</span>
      <div className="share-bar__btns">
        {/* LinkedIn */}
        <button className="share-btn share-btn--linkedin" onClick={() => share('linkedin')} aria-label="Share on LinkedIn">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>
          LinkedIn
        </button>

        {/* WhatsApp */}
        <button className="share-btn share-btn--whatsapp" onClick={() => share('whatsapp')} aria-label="Share on WhatsApp">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z"/></svg>
          WhatsApp
        </button>

        {/* X / Twitter */}
        <button className="share-btn share-btn--twitter" onClick={() => share('twitter')} aria-label="Share on X">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.748l7.73-8.835L1.254 2.25H8.08l4.259 5.63zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
          X
        </button>

        {/* Facebook */}
        <button className="share-btn share-btn--facebook" onClick={() => share('facebook')} aria-label="Share on Facebook">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
          Facebook
        </button>

        {/* Copy link */}
        <button className="share-btn share-btn--copy" onClick={copyLink} aria-label="Copy link">
          {copied
            ? <><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg> Copied!</>
            : <><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg> Copy Link</>
          }
        </button>

        {/* Native share (mobile) */}
        {typeof navigator !== 'undefined' && navigator.share && (
          <button className="share-btn share-btn--native" onClick={nativeShare} aria-label="Share">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></svg>
            More
          </button>
        )}
      </div>
    </div>
  )
}

export default function JobDetailsPage() {
  const { jobId } = useParams()
  const [job, setJob]         = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError]     = useState('')
  const { translations, lang } = useLanguage()
  const jd = translations.jobDetail
  const locale = lang === 'fr' ? 'fr-FR' : 'en-US'

  useEffect(() => {
    getJob(jobId)
      .then(setJob)
      .catch(() => setError(jd.notFound))
      .finally(() => setLoading(false))
  }, [jobId])

  if (loading) return <div className="loading-page"><span className="spinner spinner-dark" /></div>

  if (error) {
    return (
      <section className="section">
        <div className="container job-detail">
          <div className="alert alert-error">{error}</div>
          <Link to="/careers" className="btn btn-outline">{jd.back}</Link>
        </div>
      </section>
    )
  }

  return (
    <main>
      <section className="section">
        <div className="container job-detail">
          <Link to="/careers" className="job-detail__back">{jd.back}</Link>

          <div className="job-detail__hero">
            <h1>{job.title}</h1>
            <div className="job-detail__chips">
              <span className="job-detail__chip"><span>📍</span>{job.location}</span>
              <span className="job-detail__chip"><span>🏢</span>{job.department}</span>
              <span className="job-detail__chip"><span>💼</span>{job.employmentType}</span>
              <span className="job-detail__chip"><span>📅</span>{jd.closes} : {formatDate(job.closingDate, locale)}</span>
            </div>
            <p style={{ color:'rgba(255,255,255,0.75)', fontSize:'0.97rem', lineHeight:1.7 }}>
              {job.shortDescription}
            </p>
          </div>

          <ShareBar title={job.title} description={job.shortDescription} />

          {job.description && (
            <div className="job-detail__section">
              <h2>{jd.about}</h2>
              <p>{job.description}</p>
            </div>
          )}

          {job.responsibilities?.length > 0 && (
            <div className="job-detail__section">
              <h2>{jd.responsibilities}</h2>
              <ul>{job.responsibilities.map((r, i) => <li key={i}>{r}</li>)}</ul>
            </div>
          )}

          {job.requirements?.length > 0 && (
            <div className="job-detail__section">
              <h2>{jd.requirements}</h2>
              <ul>{job.requirements.map((r, i) => <li key={i}>{r}</li>)}</ul>
            </div>
          )}

          <div className="job-detail__apply-bar">
            <div>
              <strong>{jd.readyTitle}</strong>
              <p>{jd.readyDesc} {formatDate(job.closingDate, locale)}.</p>
            </div>
            <Link to={`/careers/${jobId}/apply`} className="btn btn-primary btn-lg">
              {jd.applyBtn}
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}
