import React, { useEffect, useState, useRef } from 'react'
import { Link, useParams } from 'react-router-dom'
import { getJob } from '../../services/jobsService'
import { uploadCV, submitApplication } from '../../services/applicationsService'
import { sendApplicationNotification } from '../../services/notificationService'
import { useLanguage } from '../../contexts/LanguageContext'
import './Careers.css'

const ALLOWED_TYPES = ['application/pdf', 'application/msword',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document']
const MAX_SIZE = 5 * 1024 * 1024

function Field({ label, required, error, children }) {
  return (
    <div className="form-group">
      <label className="form-label">{label}{required && <span>*</span>}</label>
      {children}
      {error && <p className="form-error">{error}</p>}
    </div>
  )
}

export default function ApplyPage() {
  const { jobId } = useParams()
  const [job, setJob]               = useState(null)
  const [jobLoading, setJobLoading] = useState(true)
  const [submitted, setSubmitted]   = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [uploadPct, setUploadPct]   = useState(0)
  const [errors, setErrors]         = useState({})
  const [dragOver, setDragOver]     = useState(false)
  const fileRef = useRef(null)
  const { translations } = useLanguage()
  const a = translations.apply

  const [form, setForm] = useState({
    fullName: '', email: '', phone: '', location: '',
    qualification: '', experience: '', coverMessage: '', portfolioUrl: '',
  })
  const [cvFile, setCvFile] = useState(null)

  useEffect(() => {
    getJob(jobId).then(setJob).catch(() => {}).finally(() => setJobLoading(false))
  }, [jobId])

  function set(field, value) {
    setForm((f) => ({ ...f, [field]: value }))
    setErrors((e) => ({ ...e, [field]: '' }))
  }

  function handleFile(file) {
    if (!file) return
    if (!ALLOWED_TYPES.includes(file.type)) {
      setErrors((e) => ({ ...e, cv: a.errCvType }))
      return
    }
    if (file.size > MAX_SIZE) {
      setErrors((e) => ({ ...e, cv: a.errCvSize }))
      return
    }
    setCvFile(file)
    setErrors((e) => ({ ...e, cv: '' }))
  }

  function validate() {
    const errs = {}
    if (!form.fullName.trim())  errs.fullName = a.errName
    if (!form.email.trim())     errs.email    = a.errEmail
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errs.email = a.errEmailInvalid
    if (!form.phone.trim())     errs.phone    = a.errPhone
    if (!cvFile)                errs.cv       = a.errCv
    return errs
  }

  async function handleSubmit(e) {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length) { setErrors(errs); return }
    setSubmitting(true)
    try {
      const cvUrl = await uploadCV(jobId, cvFile, setUploadPct)
      const applicationData = { ...form, jobId, jobTitle: job?.title || '', cvUrl, status: 'new' }
      await submitApplication(applicationData)
      await sendApplicationNotification(applicationData)
      setSubmitted(true)
    } catch {
      setErrors({ submit: a.errorSubmit })
    } finally {
      setSubmitting(false)
    }
  }

  if (jobLoading) return <div className="loading-page"><span className="spinner spinner-dark" /></div>

  if (submitted) {
    return (
      <main>
        <section className="section">
          <div className="container apply-form">
            <div className="card" style={{ padding:'48px 36px', textAlign:'center' }}>
              <div style={{ fontSize:'3.5rem', marginBottom:16 }}>🎉</div>
              <h2 style={{ color:'var(--navy)', marginBottom:12 }}>{a.successTitle}</h2>
              <p style={{ color:'var(--gray-600)', maxWidth:480, margin:'0 auto 24px', lineHeight:1.75 }}>
                {a.successMsg}
              </p>
              <Link to="/careers" className="btn btn-primary">{a.backBtn}</Link>
            </div>
          </div>
        </section>
      </main>
    )
  }

  return (
    <main>
      <section className="section">
        <div className="container apply-form">
          <Link to={`/careers/${jobId}`} className="job-detail__back">{a.back}</Link>

          {job && <span className="apply-form__job-tag">{a.applyingFor} {job.title}</span>}

          <h1 style={{ fontSize:'1.75rem', fontWeight:800, color:'var(--navy)', marginBottom:8 }}>
            {a.title}
          </h1>
          <p style={{ color:'var(--gray-600)', marginBottom:32 }}>
            {a.required} <span style={{ color:'var(--red)' }}>*</span> {a.required2}
          </p>

          {errors.submit && <div className="alert alert-error">{errors.submit}</div>}

          <form onSubmit={handleSubmit} className="card" style={{ padding:'36px 32px' }} noValidate>
            <h3 style={{ color:'var(--navy)', fontWeight:700, marginBottom:20, fontSize:'1rem' }}>
              {a.personalInfo}
            </h3>

            <div className="form-row">
              <Field label={a.fullName} required error={errors.fullName}>
                <input className={`form-input${errors.fullName ? ' error' : ''}`} value={form.fullName} onChange={(e) => set('fullName', e.target.value)} placeholder={a.locationPlaceholder.replace('Ville, ', '')} />
              </Field>
              <Field label={a.email} required error={errors.email}>
                <input type="email" className={`form-input${errors.email ? ' error' : ''}`} value={form.email} onChange={(e) => set('email', e.target.value)} placeholder="email@example.com" />
              </Field>
            </div>

            <div className="form-row">
              <Field label={a.phone} required error={errors.phone}>
                <input type="tel" className={`form-input${errors.phone ? ' error' : ''}`} value={form.phone} onChange={(e) => set('phone', e.target.value)} placeholder={a.phonePlaceholder} />
              </Field>
              <Field label={a.location} error={errors.location}>
                <input className="form-input" value={form.location} onChange={(e) => set('location', e.target.value)} placeholder={a.locationPlaceholder} />
              </Field>
            </div>

            <div className="form-row">
              <Field label={a.qualification} error={errors.qualification}>
                <select className="form-select" value={form.qualification} onChange={(e) => set('qualification', e.target.value)}>
                  <option value="">{a.selectQualification}</option>
                  {a.qualifications.map((q) => <option key={q} value={q}>{q}</option>)}
                </select>
              </Field>
              <Field label={a.experience} error={errors.experience}>
                <select className="form-select" value={form.experience} onChange={(e) => set('experience', e.target.value)}>
                  <option value="">{a.selectExperience}</option>
                  {a.experienceOptions.map((x) => <option key={x} value={x}>{x}</option>)}
                </select>
              </Field>
            </div>

            <Field label={a.cover} error={errors.coverMessage}>
              <textarea className="form-textarea" rows={5} value={form.coverMessage} onChange={(e) => set('coverMessage', e.target.value)} placeholder={a.coverPlaceholder} />
            </Field>

            <Field label={a.portfolio} error={errors.portfolioUrl}>
              <input type="url" className="form-input" value={form.portfolioUrl} onChange={(e) => set('portfolioUrl', e.target.value)} placeholder={a.portfolioPlaceholder} />
            </Field>

            <Field label={a.cvLabel} required error={errors.cv}>
              <div
                className={`upload-area${dragOver ? ' drag-over' : ''}`}
                onDragOver={(e) => { e.preventDefault(); setDragOver(true) }}
                onDragLeave={() => setDragOver(false)}
                onDrop={(e) => { e.preventDefault(); setDragOver(false); handleFile(e.dataTransfer.files[0]) }}
              >
                <input ref={fileRef} type="file" accept=".pdf,.doc,.docx" onChange={(e) => handleFile(e.target.files[0])} />
                <div className="upload-area__icon">📎</div>
                <p className="upload-area__label"><strong>{a.uploadClick}</strong> {a.uploadOr}</p>
                <p className="upload-area__hint">{a.uploadHint}</p>
                {cvFile && <p className="upload-area__file">✓ {cvFile.name}</p>}
              </div>
              {submitting && uploadPct > 0 && uploadPct < 100 && (
                <div className="progress-bar-wrap">
                  <div className="progress-bar-fill" style={{ width:`${uploadPct}%` }} />
                </div>
              )}
            </Field>

            <button type="submit" className="btn btn-primary btn-lg" disabled={submitting} style={{ marginTop:8, minWidth:200 }}>
              {submitting ? <><span className="spinner" /> {a.submitting}</> : a.submitBtn}
            </button>
          </form>
        </div>
      </section>
    </main>
  )
}
