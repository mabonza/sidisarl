import React, { useEffect, useState } from 'react'
import { getAllJobs, createJob, updateJob, deleteJob, toggleJobActive } from '../../services/jobsService'
import JobForm from './JobForm'
import './Admin.css'

function formatDate(val) {
  if (!val) return '—'
  if (val.toDate) return val.toDate().toLocaleDateString('en-GB')
  return new Date(val).toLocaleDateString('en-GB')
}

export default function AdminCareers() {
  const [jobs, setJobs]         = useState([])
  const [loading, setLoading]   = useState(true)
  const [saving, setSaving]     = useState(false)
  const [modal, setModal]       = useState(null) // null | 'create' | job object
  const [error, setError]       = useState('')
  const [success, setSuccess]   = useState('')

  function flash(msg, type = 'success') {
    type === 'success' ? setSuccess(msg) : setError(msg)
    setTimeout(() => { setSuccess(''); setError('') }, 3500)
  }

  async function load() {
    try {
      setJobs(await getAllJobs())
    } catch {
      setError('Failed to load jobs.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { load() }, [])

  async function handleSave(formData) {
    setSaving(true)
    try {
      if (modal === 'create') {
        await createJob(formData)
        flash('Job created successfully.')
      } else {
        await updateJob(modal.id, formData)
        flash('Job updated successfully.')
      }
      setModal(null)
      load()
    } catch {
      flash('Failed to save job.', 'error')
    } finally {
      setSaving(false)
    }
  }

  async function handleDelete(job) {
    if (!window.confirm(`Delete "${job.title}"? This cannot be undone.`)) return
    try {
      await deleteJob(job.id)
      flash('Job deleted.')
      load()
    } catch {
      flash('Failed to delete job.', 'error')
    }
  }

  async function handleToggle(job) {
    try {
      await toggleJobActive(job.id, !job.isActive)
      load()
    } catch {
      flash('Failed to update job status.', 'error')
    }
  }

  const activeCount   = jobs.filter((j) => j.isActive).length
  const inactiveCount = jobs.length - activeCount

  return (
    <div className="admin-page">
      <div className="admin-page__header">
        <h2>Manage Jobs</h2>
        <button className="btn btn-primary" onClick={() => setModal('create')}>+ Post New Job</button>
      </div>

      <div className="admin-stats">
        <div className="admin-stat-card">
          <div className="admin-stat-card__label">Total Jobs</div>
          <div className="admin-stat-card__value">{jobs.length}</div>
        </div>
        <div className="admin-stat-card">
          <div className="admin-stat-card__label">Active</div>
          <div className="admin-stat-card__value" style={{ color:'var(--green)' }}>{activeCount}</div>
        </div>
        <div className="admin-stat-card">
          <div className="admin-stat-card__label">Inactive</div>
          <div className="admin-stat-card__value" style={{ color:'var(--gray-400)' }}>{inactiveCount}</div>
        </div>
      </div>

      {error   && <div className="alert alert-error">{error}</div>}
      {success && <div className="alert alert-success">{success}</div>}

      {loading ? (
        <div className="loading-page"><span className="spinner spinner-dark" /></div>
      ) : (
        <div className="table-wrap card" style={{ overflow:'hidden' }}>
          <table>
            <thead>
              <tr>
                <th>Title</th>
                <th>Department</th>
                <th>Location</th>
                <th>Type</th>
                <th>Closes</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {jobs.length === 0 && (
                <tr><td colSpan={7} style={{ textAlign:'center', color:'var(--gray-400)', padding:'32px' }}>No jobs posted yet.</td></tr>
              )}
              {jobs.map((job) => (
                <tr key={job.id}>
                  <td style={{ fontWeight:600, color:'var(--navy)' }}>{job.title}</td>
                  <td>{job.department}</td>
                  <td>{job.location}</td>
                  <td><span className="badge badge-blue">{job.employmentType}</span></td>
                  <td>{formatDate(job.closingDate)}</td>
                  <td>
                    <span className={`badge ${job.isActive ? 'badge-green' : 'badge-gray'}`}>
                      {job.isActive ? 'Active' : 'Inactive'}
                    </span>
                  </td>
                  <td>
                    <div style={{ display:'flex', gap:6, flexWrap:'wrap' }}>
                      <button className="btn btn-outline btn-sm" onClick={() => setModal(job)}>Edit</button>
                      <button className="btn btn-sm" style={{ background: job.isActive ? 'var(--gray-100)' : 'var(--green-light)', color: job.isActive ? 'var(--gray-600)' : 'var(--green-dark)', border:'none' }} onClick={() => handleToggle(job)}>
                        {job.isActive ? 'Deactivate' : 'Activate'}
                      </button>
                      <button className="btn btn-danger btn-sm" onClick={() => handleDelete(job)}>Delete</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {modal && (
        <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && setModal(null)}>
          <div className="modal">
            <div className="modal__header">
              <h2>{modal === 'create' ? 'Post New Job' : `Edit: ${modal.title}`}</h2>
              <button className="modal__close" onClick={() => setModal(null)}>✕</button>
            </div>
            <JobForm
              initial={modal === 'create' ? {} : modal}
              onSubmit={handleSave}
              loading={saving}
            />
          </div>
        </div>
      )}
    </div>
  )
}
