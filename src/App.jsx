import React from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider } from './contexts/AuthContext'
import ProtectedRoute from './components/ProtectedRoute'
import Navbar from './components/Navbar'
import Footer from './components/Footer'

import Home           from './pages/Home'
import Services       from './pages/Services'
import Contact        from './pages/Contact'
import CareersPage    from './pages/careers/CareersPage'
import JobDetailsPage from './pages/careers/JobDetailsPage'
import ApplyPage      from './pages/careers/ApplyPage'
import AdminLogin     from './pages/admin/AdminLogin'
import AdminShell     from './pages/admin/AdminShell'
import AdminCareers   from './pages/admin/AdminCareers'
import AdminApplications from './pages/admin/AdminApplications'

function PublicLayout({ children }) {
  return (
    <div style={{ display:'flex', flexDirection:'column', minHeight:'100vh' }}>
      <Navbar />
      <div style={{ flex:1 }}>{children}</div>
      <Footer />
    </div>
  )
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          {/* Public routes */}
          <Route path="/" element={<PublicLayout><Home /></PublicLayout>} />
          <Route path="/services" element={<PublicLayout><Services /></PublicLayout>} />
          <Route path="/contact"  element={<PublicLayout><Contact /></PublicLayout>} />
          <Route path="/careers"  element={<PublicLayout><CareersPage /></PublicLayout>} />
          <Route path="/careers/:jobId"       element={<PublicLayout><JobDetailsPage /></PublicLayout>} />
          <Route path="/careers/:jobId/apply" element={<PublicLayout><ApplyPage /></PublicLayout>} />

          {/* Admin routes */}
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route
            path="/admin"
            element={
              <ProtectedRoute>
                <AdminShell />
              </ProtectedRoute>
            }
          >
            <Route index element={<Navigate to="/admin/careers" replace />} />
            <Route path="careers"      element={<AdminCareers />} />
            <Route path="applications" element={<AdminApplications />} />
          </Route>

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  )
}
