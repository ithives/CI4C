import { useState } from 'react'
import { Outlet, useParams, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Menu, Bell, LogOut, Globe } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import { useTranslation } from 'react-i18next'
import Sidebar from './Sidebar'

export default function DashboardLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const { user, logout } = useAuth()
  const { i18n } = useTranslation()
  const { locale } = useParams<{ locale: string }>()
  const navigate = useNavigate()
  const isAr = i18n.language === 'ar'

  const handleLogout = async () => {
    await logout()
    navigate('/login')
  }

  const toggleLocale = () => {
    const newLocale = locale === 'en' ? 'ar' : 'en'
    i18n.changeLanguage(newLocale)
    const currentPath = window.location.pathname
    const newPath = currentPath.replace(`/${locale}/`, `/${newLocale}/`)
    navigate(newPath)
  }

  const roleColor =
    user?.role === 'admin' ? 'border-secondary-500' :
    user?.role === 'provider' ? 'border-accent-500' :
    'border-primary-500'

  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden">
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top bar */}
        <header className={`bg-white border-b-2 ${roleColor} px-4 py-3 flex items-center justify-between flex-shrink-0 shadow-sm`}>
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(true)}
              className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
            >
              <Menu size={20} className="text-gray-600" />
            </button>
            <div className="hidden md:block">
              <h1 className="text-sm font-semibold text-gray-800">
                {isAr ? 'مرحباً،' : 'Welcome,'} {user?.displayName || user?.email?.split('@')[0]}
              </h1>
              <p className="text-xs text-gray-500 capitalize">{user?.role} Portal</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {/* Locale toggle */}
            <button
              onClick={toggleLocale}
              className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
            >
              <Globe size={14} />
              {locale === 'en' ? 'عربي' : 'English'}
            </button>

            {/* Notification bell (placeholder) */}
            <button className="relative p-2 rounded-lg hover:bg-gray-100 transition-colors">
              <Bell size={18} className="text-gray-600" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" />
            </button>

            {/* Avatar */}
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary-400 to-accent-500 flex items-center justify-center text-white text-xs font-bold">
                {(user?.displayName || user?.email || 'U')[0].toUpperCase()}
              </div>
            </div>

            {/* Logout */}
            <button
              onClick={handleLogout}
              className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-red-600 hover:bg-red-50 rounded-lg transition-colors"
            >
              <LogOut size={14} />
              <span className="hidden sm:inline">{isAr ? 'خروج' : 'Logout'}</span>
            </button>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 overflow-y-auto p-4 md:p-6">
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25 }}
          >
            <Outlet />
          </motion.div>
        </main>
      </div>
    </div>
  )
}
