import React from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import Home from './pages/Home.jsx'
import ProjectsCategories from './pages/ProjectsCategories.jsx'
import CategoryDetail from './pages/CategoryDetail.jsx'
import ProjectDetail from './pages/ProjectDetail.jsx'
import Resume from './pages/Resume.jsx'
import NotFound from './pages/NotFound.jsx'

import ProtectedRoute from './components/ProtectedRoute.jsx'
import AdminLogin from './admin/AdminLogin.jsx'
import AdminLayout from './admin/AdminLayout.jsx'
import AdminDashboard from './admin/AdminDashboard.jsx'
import AdminHome from './admin/AdminHome.jsx'
import AdminResume from './admin/AdminResume.jsx'
import AdminCategories from './admin/AdminCategories.jsx'
import AdminProjects from './admin/AdminProjects.jsx'
import AdminSettings from './admin/AdminSettings.jsx'

function PublicLayout({ children }) {
  return (
    <div className="flex min-h-screen flex-col font-body">
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  )
}

export default function App() {
  const location = useLocation()
  const isAdminRoute = location.pathname.startsWith('/admin')

  if (isAdminRoute) {
    return (
      <Routes>
        <Route path="/admin" element={<AdminLogin />} />
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route
          path="/admin/dashboard"
          element={
            <ProtectedRoute>
              <AdminLayout>
                <AdminDashboard />
              </AdminLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/home"
          element={
            <ProtectedRoute>
              <AdminLayout>
                <AdminHome />
              </AdminLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/resume"
          element={
            <ProtectedRoute>
              <AdminLayout>
                <AdminResume />
              </AdminLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/categories"
          element={
            <ProtectedRoute>
              <AdminLayout>
                <AdminCategories />
              </AdminLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/projects"
          element={
            <ProtectedRoute>
              <AdminLayout>
                <AdminProjects />
              </AdminLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/settings"
          element={
            <ProtectedRoute>
              <AdminLayout>
                <AdminSettings />
              </AdminLayout>
            </ProtectedRoute>
          }
        />
        <Route path="*" element={<NotFound />} />
      </Routes>
    )
  }

  return (
    <PublicLayout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/projects" element={<ProjectsCategories />} />
        <Route path="/projects/:categorySlug" element={<CategoryDetail />} />
        <Route path="/projects/:categorySlug/:projectSlug" element={<ProjectDetail />} />
        <Route path="/resume" element={<Resume />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </PublicLayout>
  )
}
