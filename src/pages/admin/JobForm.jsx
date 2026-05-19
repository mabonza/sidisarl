import React, { useState } from 'react'

const EMPLOYMENT_TYPES = ['Full-Time', 'Part-Time', 'Contract', 'Internship', 'Temporary']

const DEPARTMENTS = [
  'Engineering', 'Personnel Services', 'Fleet Management',
  'Finance & Audit', 'Operations', 'Agriculture', 'Construction',
  'Logistics', 'Administration', 'IT', 'Other',
]

function TagInput({ label, items, onChange }) {
  const [input, setInput] = useState('')

  function add() {
    const val = input.trim()
    if (val && !items.includes(val)) onChange([...items, val])
    setInput('')
  }

  function remove(i) { onChange(items.filter((_, idx) => idx !== i)) }

  return (
    <div className="form-group">
      <label className="form-label">{label}</label>
      <div style={{ display: 'flex', gap: 8, marginBottom: 8 }}>
        <input
          className="form-input"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), add())}
          placeholder="Type and press Enter or Add"
          style={{ flex: 1 }}
        />
        <button type="button" className="btn btn-outline btn-sm" onClick={add}>Add</button>
      </div>
      {items.length > 0 && (
        <div className="tag-list">
          {items.map((item, i) => (
            <span key={i} className="tag">
              {item}
              <button type="button" onClick={() => remove(i)} aria-label="Remove">✕</button>
            </span>
          ))}
        </div>
      )}
    </div>
  )
}

export default function JobForm({ initial = {}, onSubmit, loading }) {
  const [form, setForm] = useState({
    title:            initial.title            || '',
    department:       initial.department       || '',
    location:         initial.location         || '',
    employmentType:   initial.employmentType   || '',
    shortDescription: initial.shortDescription || '',
    description:      initial.description      || '',
    responsibilities: initial.responsibilities || [],
    requirements:     initial.requirements     || [],
    closingDate:      initial.closingDate      || '',
    isActive:         initial.isActive !== undefined ? initial.isActive : true,
  })
  const [errors, setErrors] = useState({})

  function set(field, value) {
    setForm((f) => ({ ...f, [field]: value }))
    setErrors((e) => ({ ...e, [field]: '' }))
  }

  function validate() {
    const errs = {}
    if (!form.title.trim())            errs.title            = 'Title is required.'
    if (!form.department)              errs.department       = 'Department is required.'
    if (!form.location.trim())         errs.location         = 'Location is required.'
    if (!form.employmentType)          errs.employmentType   = 'Employment type is required.'
    if (!form.shortDescription.trim()) errs.shortDescription = 'Short description is required.'
    if (!form.closingDate)             errs.closingDate      = 'Closing date is required.'
    return errs
  }

  function handleSubmit(e) {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length) { setErrors(errs); return }
    onSubmit(form)
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <div className="modal__body">
        <div className="form-row">
          <div className="form-group">
            <label className="form-label">Job Title <span>*</span></label>
            <input className={`form-input${errors.title ? ' error' : ''}`} value={form.title} onChange={(e) => set('title', e.target.value)} placeholder="e.g. Civil Engineer" />
            {errors.title && <p className="form-error">{errors.title}</p>}
          </div>
          <div className="form-group">
            <label className="form-label">Department <span>*</span></label>
            <select className={`form-select${errors.department ? ' error' : ''}`} value={form.department} onChange={(e) => set('department', e.target.value)}>
              <option value="">Select department</option>
              {DEPARTMENTS.map((d) => <option key={d} value={d}>{d}</option>)}
            </select>
            {errors.department && <p className="form-error">{errors.department}</p>}
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label className="form-label">Location <span>*</span></label>
            <input className={`form-input${errors.location ? ' error' : ''}`} value={form.location} onChange={(e) => set('location', e.target.value)} placeholder="City, Country" />
            {errors.location && <p className="form-error">{errors.location}</p>}
          </div>
          <div className="form-group">
            <label className="form-label">Employment Type <span>*</span></label>
            <select className={`form-select${errors.employmentType ? ' error' : ''}`} value={form.employmentType} onChange={(e) => set('employmentType', e.target.value)}>
              <option value="">Select type</option>
              {EMPLOYMENT_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
            </select>
            {errors.employmentType && <p className="form-error">{errors.employmentType}</p>}
          </div>
        </div>

        <div className="form-group">
          <label className="form-label">Short Description <span>*</span></label>
          <input className={`form-input${errors.shortDescription ? ' error' : ''}`} value={form.shortDescription} onChange={(e) => set('shortDescription', e.target.value)} placeholder="One-line summary shown on the job card" />
          {errors.shortDescription && <p className="form-error">{errors.shortDescription}</p>}
        </div>

        <div className="form-group">
          <label className="form-label">Full Description</label>
          <textarea className="form-textarea" rows={4} value={form.description} onChange={(e) => set('description', e.target.value)} placeholder="Detailed role overview..." />
        </div>

        <TagInput label="Responsibilities (one per entry)" items={form.responsibilities} onChange={(v) => set('responsibilities', v)} />
        <TagInput label="Requirements (one per entry)" items={form.requirements} onChange={(v) => set('requirements', v)} />

        <div className="form-row">
          <div className="form-group">
            <label className="form-label">Closing Date <span>*</span></label>
            <input type="date" className={`form-input${errors.closingDate ? ' error' : ''}`} value={form.closingDate} onChange={(e) => set('closingDate', e.target.value)} />
            {errors.closingDate && <p className="form-error">{errors.closingDate}</p>}
          </div>
          <div className="form-group" style={{ display:'flex', alignItems:'center', gap:10, paddingTop:28 }}>
            <input type="checkbox" id="isActive" checked={form.isActive} onChange={(e) => set('isActive', e.target.checked)} style={{ width:18, height:18, accentColor:'var(--green)' }} />
            <label htmlFor="isActive" style={{ fontWeight:600, cursor:'pointer' }}>Active (visible to public)</label>
          </div>
        </div>
      </div>

      <div className="modal__footer">
        <button type="submit" className="btn btn-primary" disabled={loading}>
          {loading ? <><span className="spinner" /> Saving…</> : 'Save Job'}
        </button>
      </div>
    </form>
  )
}
