import { useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import Layout from './components/layout/Layout'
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

function App() {
  const { i18n } = useTranslation()

  useEffect(() => {
    const dir = i18n.language === 'ar' ? 'rtl' : 'ltr'
    document.documentElement.setAttribute('dir', dir)
    document.documentElement.setAttribute('lang', i18n.language)
  }, [i18n.language])

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Navigate to="/en/" replace />} />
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
        </Route>
      </Routes>
    </Router>
  )
}

export default App
