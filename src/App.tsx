import { useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'

import { AuthProvider } from './context/AuthContext'
import ProtectedRoute from './components/ui/ProtectedRoute'
import Layout from './components/layout/Layout'
import DashboardLayout from './components/layout/DashboardLayout'

import Home from './pages/Home'
import About from './pages/About'
import PatientServices from './pages/PatientServices'
import PatientServiceDetail from './pages/PatientServiceDetail'
import FacilityServices from './pages/FacilityServices'
import FacilityServiceDetail from './pages/FacilityServiceDetail'
import PatientIntake from './pages/PatientIntake'
import FacilityInquiry from './pages/FacilityInquiry'
import Assessment from './pages/Assessment'
import BlogListing from './pages/BlogListing'
import BlogArticle from './pages/BlogArticle'
import Contact from './pages/Contact'
import Privacy from './pages/Privacy'
import Gallery from './pages/public/Gallery'
import GalleryProviderDetail from './pages/public/GalleryProviderDetail'

import Login from './pages/auth/Login'
import Register from './pages/auth/Register'
import ForgotPassword from './pages/auth/ForgotPassword'
import InviteAccept from './pages/auth/InviteAccept'

import PatientDashboard from './pages/patient/PatientDashboard'
import PatientIntakePage from './pages/patient/PatientIntakePage'
import PatientDocuments from './pages/patient/PatientDocuments'
import PatientProfile from './pages/patient/PatientProfile'

import ProviderDashboard from './pages/provider/ProviderDashboard'
import ProviderOnboarding from './pages/provider/ProviderOnboarding'
import ProviderProfile from './pages/provider/ProviderProfile'
import ProviderServices from './pages/provider/ProviderServices'
import ProviderDocuments from './pages/provider/ProviderDocuments'

import AdminDashboard from './pages/admin/AdminDashboard'
import AdminPatients from './pages/admin/AdminPatients'
import AdminProviders from './pages/admin/AdminProviders'
import AdminInvitations from './pages/admin/AdminInvitations'
import AdminGallery from './pages/admin/AdminGallery'

function App() {
  const { i18n } = useTranslation()

  useEffect(() => {
    const dir = i18n.language === 'ar' ? 'rtl' : 'ltr'
    document.documentElement.setAttribute('dir', dir)
    document.documentElement.setAttribute('lang', i18n.language)
  }, [i18n.language])

  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/" element={<Navigate to="/en/" replace />} />

          {/* ── Auth pages (no locale prefix, no layout) ── */}
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/invite/:token" element={<InviteAccept />} />

          {/* ── Public pages with locale + Layout ── */}
          <Route path="/:locale" element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="about" element={<About />} />
            <Route path="services/parents" element={<PatientServices />} />
            <Route path="services/parents/:slug" element={<PatientServiceDetail />} />
            <Route path="services/business" element={<FacilityServices />} />
            <Route path="services/business/:slug" element={<FacilityServiceDetail />} />
            <Route path="intake" element={<PatientIntake />} />
            <Route path="inquiry" element={<FacilityInquiry />} />
            <Route path="assessment" element={<Assessment />} />
            <Route path="blog" element={<BlogListing />} />
            <Route path="blog/:slug" element={<BlogArticle />} />
            <Route path="contact" element={<Contact />} />
            <Route path="privacy" element={<Privacy />} />
            <Route path="gallery" element={<Gallery />} />
            <Route path="gallery/:id" element={<GalleryProviderDetail />} />
          </Route>

          {/* ── Patient portal ── */}
          <Route path="/:locale/patient" element={
            <ProtectedRoute allowedRoles={['patient']}>
              <DashboardLayout />
            </ProtectedRoute>
          }>
            <Route path="dashboard" element={<PatientDashboard />} />
            <Route path="intake" element={<PatientIntakePage />} />
            <Route path="documents" element={<PatientDocuments />} />
            <Route path="profile" element={<PatientProfile />} />
          </Route>

          {/* ── Provider portal ── */}
          <Route path="/:locale/provider" element={
            <ProtectedRoute allowedRoles={['provider']}>
              <DashboardLayout />
            </ProtectedRoute>
          }>
            <Route path="dashboard" element={<ProviderDashboard />} />
            <Route path="onboarding" element={<ProviderOnboarding />} />
            <Route path="profile" element={<ProviderProfile />} />
            <Route path="services" element={<ProviderServices />} />
            <Route path="documents" element={<ProviderDocuments />} />
          </Route>

          {/* ── Admin portal ── */}
          <Route path="/:locale/admin" element={
            <ProtectedRoute allowedRoles={['admin']}>
              <DashboardLayout />
            </ProtectedRoute>
          }>
            <Route path="dashboard" element={<AdminDashboard />} />
            <Route path="patients" element={<AdminPatients />} />
            <Route path="providers" element={<AdminProviders />} />
            <Route path="invitations" element={<AdminInvitations />} />
            <Route path="gallery" element={<AdminGallery />} />
          </Route>
        </Routes>
      </Router>
    </AuthProvider>
  )
}

export default App
