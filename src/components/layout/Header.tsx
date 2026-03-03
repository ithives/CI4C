import { useState, useEffect } from 'react'
import { Link, useParams, useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { Menu, X, LayoutDashboard, LogOut, User } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { useAuth } from '../../context/AuthContext'

export default function Header() {
  const { t, i18n } = useTranslation('common')
  const { locale } = useParams<{ locale: string }>()
  const navigate = useNavigate()
  const { user, logout } = useAuth()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  const currentLocale = locale || 'en'

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const toggleLanguage = () => {
    const newLocale = currentLocale === 'en' ? 'ar' : 'en'
    i18n.changeLanguage(newLocale)
    const currentPath = window.location.pathname
    const newPath = currentPath.replace(`/${currentLocale}/`, `/${newLocale}/`)
    navigate(newPath)
  }

  const handleLogout = async () => {
    await logout()
    navigate(`/${currentLocale}/`)
  }

  const dashboardPath =
    user?.role === 'admin' ? `/${currentLocale}/admin/dashboard` :
    user?.role === 'provider' ? `/${currentLocale}/provider/dashboard` :
    `/${currentLocale}/patient/dashboard`

  const navLinks = [
    { label: t('nav.home'), href: `/${currentLocale}/` },
    { label: t('nav.about'), href: `/${currentLocale}/about` },
    { label: 'Gallery', href: `/${currentLocale}/gallery` },
    { label: t('nav.assessment'), href: `/${currentLocale}/assessment` },
    { label: t('nav.blog'), href: `/${currentLocale}/blog` },
    { label: t('nav.contact'), href: `/${currentLocale}/contact` },
  ]

  return (
    <header className={`sticky top-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white/80 backdrop-blur-md shadow-md' : 'bg-white shadow-sm'}`}>
      <div className="container flex items-center justify-between h-20">
        {/* Logo */}
        <Link to={`/${currentLocale}/`} className="flex items-center gap-2 group">
          <motion.div
            whileHover={{ rotate: 360 }}
            transition={{ duration: 0.6, ease: 'easeInOut' }}
            className="w-10 h-10 bg-gradient-to-br from-primary-500 via-accent-500 to-secondary-500 rounded-full flex items-center justify-center"
          >
            <span className="text-white font-bold text-lg">CL4C</span>
          </motion.div>
          <span className="font-bold text-xl text-gray-900 hidden sm:inline group-hover:text-primary-500 transition-colors">CL4C</span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-6">
          <Link to={`/${currentLocale}/services/parents`} className="relative text-gray-700 hover:text-primary-500 font-medium transition-colors after:absolute after:bottom-[-4px] after:left-0 after:h-[2px] after:w-0 after:bg-primary-500 after:transition-all hover:after:w-full">
            {t('nav.forParents')}
          </Link>
          <Link to={`/${currentLocale}/services/business`} className="relative text-gray-700 hover:text-primary-500 font-medium transition-colors after:absolute after:bottom-[-4px] after:left-0 after:h-[2px] after:w-0 after:bg-primary-500 after:transition-all hover:after:w-full">
            {t('nav.forBusinesses')}
          </Link>
          {navLinks.map((link) => (
            <Link key={link.href} to={link.href} className="relative text-gray-700 hover:text-primary-500 font-medium transition-colors after:absolute after:bottom-[-4px] after:left-0 after:h-[2px] after:w-0 after:bg-primary-500 after:transition-all hover:after:w-full">
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Right side actions */}
        <div className="flex items-center gap-3">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={toggleLanguage}
            className="px-3 py-2 rounded-lg bg-gray-100 hover:bg-primary-50 hover:text-primary-600 text-sm font-medium text-gray-900 transition-colors"
          >
            {t('language')}
          </motion.button>

          {user ? (
            /* Logged in: avatar + dashboard link + logout */
            <div className="hidden md:flex items-center gap-2">
              <Link to={dashboardPath}
                className="flex items-center gap-1.5 px-3 py-2 bg-primary-50 hover:bg-primary-100 text-primary-700 rounded-lg text-sm font-medium transition-colors">
                <LayoutDashboard size={15} />
                <span className="capitalize">{user.role}</span>
              </Link>
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary-400 to-accent-500 flex items-center justify-center text-white text-xs font-bold">
                {(user.displayName || user.email || 'U')[0].toUpperCase()}
              </div>
              <button onClick={handleLogout}
                className="p-2 hover:bg-red-50 text-gray-400 hover:text-red-500 rounded-lg transition-colors">
                <LogOut size={16} />
              </button>
            </div>
          ) : (
            /* Guest: Sign In + Register buttons */
            <div className="hidden md:flex items-center gap-2">
              <Link to="/login"
                className="flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-gray-700 hover:text-primary-600 transition-colors">
                <User size={15} />
                Sign In
              </Link>
              <Link to="/register"
                className="px-4 py-2 bg-gradient-to-r from-primary-500 to-accent-500 text-white text-sm font-semibold rounded-xl shadow-md shadow-primary-500/20 hover:shadow-lg hover:shadow-primary-500/30 transition-all">
                Get Started
              </Link>
            </div>
          )}

          {/* Mobile Menu Button */}
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 hover:bg-gray-100 rounded-lg"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </motion.button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="md:hidden bg-white/95 backdrop-blur-sm border-t overflow-hidden"
          >
            <nav className="container py-4 flex flex-col gap-4">
              <Link to={`/${currentLocale}/services/parents`} className="text-gray-700 hover:text-primary-500 font-medium transition-colors" onClick={() => setMobileMenuOpen(false)}>
                {t('nav.forParents')}
              </Link>
              <Link to={`/${currentLocale}/services/business`} className="text-gray-700 hover:text-primary-500 font-medium transition-colors" onClick={() => setMobileMenuOpen(false)}>
                {t('nav.forBusinesses')}
              </Link>
              {navLinks.map((link) => (
                <Link key={link.href} to={link.href} className="text-gray-700 hover:text-primary-500 font-medium transition-colors" onClick={() => setMobileMenuOpen(false)}>
                  {link.label}
                </Link>
              ))}
              <hr className="border-gray-100" />
              {user ? (
                <>
                  <Link to={dashboardPath} onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center gap-2 text-primary-600 font-medium">
                    <LayoutDashboard size={16} /> My Dashboard
                  </Link>
                  <button onClick={() => { handleLogout(); setMobileMenuOpen(false) }}
                    className="flex items-center gap-2 text-red-500 font-medium text-left">
                    <LogOut size={16} /> Sign Out
                  </button>
                </>
              ) : (
                <>
                  <Link to="/login" onClick={() => setMobileMenuOpen(false)} className="text-gray-700 font-medium hover:text-primary-600 transition-colors">Sign In</Link>
                  <Link to="/register" onClick={() => setMobileMenuOpen(false)}
                    className="inline-flex items-center justify-center px-4 py-2 bg-gradient-to-r from-primary-500 to-accent-500 text-white text-sm font-semibold rounded-xl">
                    Get Started
                  </Link>
                </>
              )}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
