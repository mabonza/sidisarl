import React from 'react'
import { NavLink, Link, Outlet, useNavigate } from 'react-router-dom'
import { signOut } from 'firebase/auth'
import { auth } from '../../firebase'
import { useAuth } from '../../contexts/AuthContext'
import './Admin.css'

export default function AdminShell() {
  const { user } = useAuth()
  const navigate = useNavigate()

  async function handleLogout() {
    await signOut(auth)
    navigate('/admin/login')
  }

  return (
    <div className="admin-shell">
      <aside className="admin-sidebar">
        <div className="admin-sidebar__logo">SIDI<span>SARL</span> Admin</div>
        <nav>
          <NavLink to="/admin/careers">📋 Jobs</NavLink>
          <NavLink to="/admin/applications">📨 Applications</NavLink>
        </nav>
        <div className="admin-sidebar__bottom">
          <Link to="/" className="admin-sidebar__view-site">🌐 View Website</Link>
          <button onClick={handleLogout}>🔓 Sign Out</button>
        </div>
      </aside>

      <div className="admin-content">
        <div className="admin-topbar">
          <h1>SIDI SARL — Admin</h1>
          <span className="admin-topbar__user">{user?.email}</span>
        </div>
        <Outlet />
      </div>
    </div>
  )
}
