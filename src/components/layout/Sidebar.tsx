import { NavLink, useParams } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { motion, AnimatePresence } from 'framer-motion'
import {
  LayoutDashboard, FileText, Upload, Brain, User,
  Building2, Briefcase, Shield, Users, Mail,
  Image, X, ChevronRight
} from 'lucide-react'
import { useAuth } from '../../context/AuthContext'

interface SidebarProps {
  open: boolean
  onClose: () => void
}

const patientNav = (locale: string) => [
  { label: 'Dashboard', labelAr: 'لوحة التحكم', icon: LayoutDashboard, to: `/${locale}/patient/dashboard` },
  { label: 'My Intake', labelAr: 'ملف القبول', icon: FileText, to: `/${locale}/patient/intake` },
  { label: 'Documents', labelAr: 'الوثائق', icon: Upload, to: `/${locale}/patient/documents` },
  { label: 'Assessments', labelAr: 'التقييمات', icon: Brain, to: `/${locale}/assessment` },
  { label: 'Profile', labelAr: 'الملف الشخصي', icon: User, to: `/${locale}/patient/profile` },
]

const providerNav = (locale: string) => [
  { label: 'Dashboard', labelAr: 'لوحة التحكم', icon: LayoutDashboard, to: `/${locale}/provider/dashboard` },
  { label: 'My Profile', labelAr: 'ملفي', icon: Building2, to: `/${locale}/provider/profile` },
  { label: 'Services', labelAr: 'الخدمات', icon: Briefcase, to: `/${locale}/provider/services` },
  { label: 'Documents', labelAr: 'الوثائق', icon: Upload, to: `/${locale}/provider/documents` },
]

const adminNav = (locale: string) => [
  { label: 'Dashboard', labelAr: 'لوحة التحكم', icon: LayoutDashboard, to: `/${locale}/admin/dashboard` },
  { label: 'Patients', labelAr: 'المرضى', icon: Users, to: `/${locale}/admin/patients` },
  { label: 'Providers', labelAr: 'مقدمو الخدمة', icon: Building2, to: `/${locale}/admin/providers` },
  { label: 'Invitations', labelAr: 'الدعوات', icon: Mail, to: `/${locale}/admin/invitations` },
  { label: 'Gallery', labelAr: 'المعرض', icon: Image, to: `/${locale}/admin/gallery` },
]

export default function Sidebar({ open, onClose }: SidebarProps) {
  const { user } = useAuth()
  const { i18n } = useTranslation()
  const { locale } = useParams<{ locale: string }>()
  const currentLocale = locale || 'en'
  const isAr = i18n.language === 'ar'

  const navItems =
    user?.role === 'admin' ? adminNav(currentLocale) :
    user?.role === 'provider' ? providerNav(currentLocale) :
    patientNav(currentLocale)

  const roleLabel = user?.role === 'admin' ? (isAr ? 'لوحة الإدارة' : 'Admin Panel') :
    user?.role === 'provider' ? (isAr ? 'بوابة المزود' : 'Provider Portal') :
    (isAr ? 'بوابة المريض' : 'Patient Portal')

  const roleColor = user?.role === 'admin' ? 'from-secondary-500 to-accent-500' :
    user?.role === 'provider' ? 'from-accent-500 to-primary-500' :
    'from-primary-500 to-secondary-500'

  const sidebarContent = (
    <div className="flex flex-col h-full bg-gray-900 text-white w-64">
      {/* Logo + role */}
      <div className={`p-6 bg-gradient-to-br ${roleColor}`}>
        <div className="flex items-center justify-between mb-1">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center">
              <Shield className="w-4 h-4 text-white" />
            </div>
            <span className="font-bold text-lg">CL4C</span>
          </div>
          <button onClick={onClose} className="md:hidden text-white/70 hover:text-white">
            <X size={20} />
          </button>
        </div>
        <p className="text-xs text-white/70 mt-1">{roleLabel}</p>
        <p className="text-sm font-medium truncate mt-2">{user?.displayName || user?.email}</p>
      </div>

      {/* Nav items */}
      <nav className="flex-grow p-4 space-y-1">
        {navItems.map((item) => {
          const Icon = item.icon
          return (
            <NavLink
              key={item.to}
              to={item.to}
              onClick={onClose}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all group ${
                  isActive
                    ? 'bg-white/15 text-white'
                    : 'text-gray-400 hover:text-white hover:bg-white/8'
                }`
              }
            >
              <Icon size={18} className="flex-shrink-0" />
              <span className="flex-grow">{isAr ? item.labelAr : item.label}</span>
              <ChevronRight size={14} className="opacity-0 group-hover:opacity-50 transition-opacity" />
            </NavLink>
          )
        })}
      </nav>

      {/* Back to site */}
      <div className="p-4 border-t border-white/10">
        <NavLink
          to={`/${currentLocale}/`}
          className="flex items-center gap-2 text-xs text-gray-500 hover:text-gray-300 transition-colors"
        >
          <ChevronRight size={12} className="rotate-180" />
          {isAr ? 'العودة للموقع' : 'Back to website'}
        </NavLink>
      </div>
    </div>
  )

  return (
    <>
      {/* Desktop sidebar */}
      <div className="hidden md:flex flex-shrink-0">
        {sidebarContent}
      </div>

      {/* Mobile overlay */}
      <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/60 z-40 md:hidden"
              onClick={onClose}
            />
            <motion.div
              initial={{ x: -264 }}
              animate={{ x: 0 }}
              exit={{ x: -264 }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed left-0 top-0 bottom-0 z-50 md:hidden"
            >
              {sidebarContent}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
