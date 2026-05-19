import React, { useEffect, useState } from 'react'
import { getApplications, updateApplicationStatus } from '../../services/applicationsService'
import { getAllJobs } from '../../services/jobsService'
import './Admin.css'

const STATUSES = ['new', 'reviewed', 'shortlisted', 'rejected']

const STATUS_BADGE = {
  new:        'badge-blue',
  reviewed:   'badge-yellow',
  shortlisted:'badge-green',
  rejected:   'badge-red',
}

function formatDate(ts) {
  if (!ts) return '—'
  const d = ts.toDate ? ts.toDate() : new Date(ts)
  return d.toLocaleDateString('en-GB', { day:'numeric', month:'short', year:'numeric' })
}

export default function AdminApplications() {
  const [apps, setApps]         = useState([])
  const [jobs, setJobs]         = useState([])
  const [loading, setLoading]   = useState(true)
  const [selected, setSelected] = useState(null)
  const [filterJob, setFilterJob]       = useState('')
  const [filterStatus, setFilterStatus] = useState('')
  const [error, setError]   = useState('')
  const [success, setSuccess] = useState('')

  function flash(msg, type = 'success') {
    type === 'success' ? setSuccess(msg) : setError(msg)
    setTimeout(() => { setSuccess(''); setError('') }, 3000)
  }

  async function load() {
    try {
      const [a, j] = await Promise.all([
        getApplications(filterJob || null, filterStatus || null),
        getAllJobs(),
      ])
      setApps(a)
      setJobs(j)
    } catch {
      setError('Failed to load applications.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { load() }, [filterJob, filterStatus])

  async function handleStatusChange(appId, status) {
    try {
      await updateApplicationStatus(appId, status)
      setApps((prev) => prev.map((a) => a.id === appId ? { ...a, status } : a))
      if (selected?.id === appId) setSelected((s) => ({ ...s, status }))
      flash('Status updated.')
    } catch {
      flash('Failed to update status.', 'error')
    }
  }

  const counts = STATUSES.reduce((acc, s) => {
    acc[s] = apps.filter((a) => a.status === s).length
    return acc
  }, {})

  return (
    <div className="admin-page">
      <div className="admin-page__header">
        <h2>Applications</h2>
      </div>

      <div className="admin-stats">
        {STATUSES.map((s) => (
          <div key={s} className="admin-stat-card">
            <div className="admin-stat-card__label">{s.charAt(0).toUpperCase() + s.slice(1)}</div>
            <div className="admin-stat-card__value">{counts[s]}</div>
          </div>
        ))}
      </div>

      {error   && <div className="alert alert-error">{error}</div>}
      {success && <div className="alert alert-success">{success}</div>}

      <div className="admin-filters">
        <select value={filterJob} onChange={(e) => setFilterJob(e.target.value)}>
          <option value="">All Jobs</option>
          {jobs.map((j) => <option key={j.id} value={j.id}>{j.title}</option>)}
        </select>
        <select value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)}>
          <option value="">All Statuses</option>
          {STATUSES.map((s) => <option key={s} value={s}>{s.charAt(0).toUpperCase() + s.slice(1)}</option>)}
        </select>
      </div>

      {loading ? (
        <div className="loading-page"><span className="spinner spinner-dark" /></div>
      ) : (
        <div className="table-wrap card" style={{ overflow:'hidden' }}>
          <table>
            <thead>
              <tr>
                <th>Applicant</th>
                <th>Job</th>
                <th>Applied</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {apps.length === 0 && (
                <tr><td colSpan={5} style={{ textAlign:'center', color:'var(--gray-400)', padding:'32px' }}>No applications found.</td></tr>
              )}
              {apps.map((app) => (
                <tr key={app.id}>
                  <td>
                    <div style={{ fontWeight:600, color:'var(--navy)' }}>{app.fullName}</div>
                    <div style={{ fontSize:'0.8rem', color:'var(--gray-600)' }}>{app.email}</div>
                  </td>
                  <td style={{ fontSize:'0.88rem' }}>{app.jobTitle}</td>
                  <td style={{ fontSize:'0.85rem' }}>{formatDate(app.createdAt)}</td>
                  <td>
                    <select
                      value={app.status}
                      onChange={(e) => handleStatusChange(app.id, e.target.value)}
                      style={{ padding:'4px 8px', borderRadius:6, fontSize:'0.83rem', border:'1.5px solid var(--gray-200)', background:'var(--white)' }}
                    >
                      {STATUSES.map((s) => <option key={s} value={s}>{s.charAt(0).toUpperCase() + s.slice(1)}</option>)}
                    </select>
                  </td>
                  <td>
                    <div style={{ display:'flex', gap:6 }}>
                      <button className="btn btn-outline btn-sm" onClick={() => setSelected(app)}>View</button>
                      {app.cvUrl && (
                        <a
                          href={app.cvUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="btn btn-sm"
                          style={{ background:'var(--green-light)', color:'var(--green-dark)', border:'none' }}
                        >
                          CV ↗
                        </a>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {selected && (
        <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && setSelected(null)}>
          <div className="modal">
            <div className="modal__header">
              <h2>{selected.fullName}</h2>
              <button className="modal__close" onClick={() => setSelected(null)}>✕</button>
            </div>
            <div className="modal__body">
              <span className={`badge ${STATUS_BADGE[selected.status]}`} style={{ marginBottom:16, display:'inline-block' }}>
                {selected.status.charAt(0).toUpperCase() + selected.status.slice(1)}
              </span>

              <div className="app-detail-grid">
                <div className="app-detail-item"><label>Job</label><p>{selected.jobTitle}</p></div>
                <div className="app-detail-item"><label>Applied</label><p>{formatDate(selected.createdAt)}</p></div>
                <div className="app-detail-item"><label>Email</label><p><a href={`mailto:${selected.email}`} style={{ color:'var(--green)' }}>{selected.email}</a></p></div>
                <div className="app-detail-item"><label>Phone</label><p>{selected.phone}</p></div>
                <div className="app-detail-item"><label>Location</label><p>{selected.location || '—'}</p></div>
                <div className="app-detail-item"><label>Qualification</label><p>{selected.qualification || '—'}</p></div>
                <div className="app-detail-item"><label>Experience</label><p>{selected.experience || '—'}</p></div>
                {selected.portfolioUrl && (
                  <div className="app-detail-item">
                    <label>Portfolio / LinkedIn</label>
                    <p><a href={selected.portfolioUrl} target="_blank" rel="noreferrer" style={{ color:'var(--green)' }}>View ↗</a></p>
                  </div>
                )}
              </div>

              {selected.coverMessage && (
                <div style={{ marginBottom:16 }}>
                  <label style={{ fontSize:'0.78rem', fontWeight:700, color:'var(--gray-600)', textTransform:'uppercase', letterSpacing:'0.05em', display:'block', marginBottom:6 }}>Cover Message</label>
                  <p style={{ fontSize:'0.93rem', color:'var(--gray-600)', lineHeight:1.7, background:'var(--gray-50)', padding:'14px 16px', borderRadius:8 }}>{selected.coverMessage}</p>
                </div>
              )}

              <div style={{ display:'flex', gap:10, flexWrap:'wrap' }}>
                {selected.cvUrl && (
                  <a href={selected.cvUrl} target="_blank" rel="noreferrer" className="btn btn-primary btn-sm">
                    Download CV ↗
                  </a>
                )}
                <div>
                  <label style={{ fontSize:'0.82rem', fontWeight:600, marginRight:8 }}>Update Status:</label>
                  <select
                    value={selected.status}
                    onChange={(e) => handleStatusChange(selected.id, e.target.value)}
                    style={{ padding:'6px 10px', borderRadius:6, fontSize:'0.88rem', border:'1.5px solid var(--gray-200)' }}
                  >
                    {STATUSES.map((s) => <option key={s} value={s}>{s.charAt(0).toUpperCase() + s.slice(1)}</option>)}
                  </select>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
