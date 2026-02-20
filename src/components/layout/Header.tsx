import { useState, useEffect } from 'react'
import { Link, useParams, useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { Menu, X } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

export default function Header() {
  const { t, i18n } = useTranslation('common')
  const { locale } = useParams<{ locale: string }>()
  const navigate = useNavigate()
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

  const navLinks = [
    { label: t('nav.home'), href: `/${currentLocale}/` },
    { label: t('nav.about'), href: `/${currentLocale}/about` },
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
        <nav className="hidden md:flex items-center gap-8">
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

        {/* Language Toggle & Mobile Menu */}
        <div className="flex items-center gap-4">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={toggleLanguage}
            className="px-3 py-2 rounded-lg bg-gray-100 hover:bg-primary-50 hover:text-primary-600 text-sm font-medium text-gray-900 transition-colors"
          >
            {t('language')}
          </motion.button>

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
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
