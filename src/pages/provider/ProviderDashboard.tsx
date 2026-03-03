import { useTranslation } from 'react-i18next'
import { Link, useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Building2, Briefcase, Upload, CheckCircle, Clock, XCircle, AlertCircle, ArrowRight, Eye } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import { mockProviders } from '../../lib/mockApi'

function StatusBadge({ status }: { status: 'pending' | 'approved' | 'rejected' }) {
  const map = {
    pending: { bg: 'bg-amber-100', text: 'text-amber-700', icon: <Clock size={11} />, label: 'Pending Approval' },
    approved: { bg: 'bg-green-100', text: 'text-green-700', icon: <CheckCircle size={11} />, label: 'Approved' },
    rejected: { bg: 'bg-red-100', text: 'text-red-700', icon: <XCircle size={11} />, label: 'Rejected' },
  }
  const s = map[status]
  return <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium ${s.bg} ${s.text}`}>{s.icon}{s.label}</span>
}

export default function ProviderDashboard() {
  const { t } = useTranslation('dashboard')
  const { user } = useAuth()
  const { locale } = useParams<{ locale: string }>()
  const loc = locale || 'en'

  const myProfile = mockProviders.find((p) => p.userId === user?.uid) || mockProviders[0]
  const isOnboarded = !!myProfile

  const cards = [
    {
      icon: Building2, color: 'text-primary-600', bg: 'bg-primary-50',
      title: t('provider.approvalStatus'), value: <StatusBadge status={myProfile?.approvalStatus || 'pending'} />,
      action: null,
    },
    {
      icon: Briefcase, color: 'text-accent-600', bg: 'bg-accent-50',
      title: t('provider.myServices'), value: <span className="text-2xl font-bold text-gray-900">{myProfile?.services?.length || 0}</span>,
      action: { label: 'Manage Services', to: `/${loc}/provider/services` },
    },
    {
      icon: Upload, color: 'text-secondary-600', bg: 'bg-secondary-50',
      title: t('provider.myDocuments'), value: <span className="text-2xl font-bold text-gray-900">{myProfile?.documents?.length || 0}</span>,
      action: { label: 'Manage Documents', to: `/${loc}/provider/documents` },
    },
  ]

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">{t('provider.title')}</h1>
        <p className="text-gray-500 mt-1">{t('provider.welcome')}</p>
      </div>

      {!isOnboarded ? (
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-br from-accent-50 to-primary-50 border border-accent-200 rounded-2xl p-8 text-center mb-8">
          <AlertCircle size={40} className="text-accent-400 mx-auto mb-4" />
          <h3 className="font-bold text-gray-900 mb-2">{t('provider.notOnboarded')}</h3>
          <p className="text-gray-500 text-sm mb-5">Complete your provider profile to start appearing in the patient gallery.</p>
          <Link to={`/${loc}/provider/onboarding`}
            className="inline-flex items-center gap-2 bg-gradient-to-r from-accent-500 to-primary-500 text-white font-semibold px-6 py-3 rounded-xl shadow-lg hover:shadow-xl transition-all">
            {t('provider.completeOnboarding')} <ArrowRight size={16} />
          </Link>
        </motion.div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-8">
          {cards.map((card, i) => {
            const Icon = card.icon
            return (
              <motion.div key={i} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}
                className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm hover:shadow-md transition-shadow">
                <div className={`w-11 h-11 ${card.bg} rounded-xl flex items-center justify-center mb-4`}>
                  <Icon size={22} className={card.color} />
                </div>
                <h3 className="font-semibold text-gray-700 text-sm mb-2">{card.title}</h3>
                <div className="mb-4">{card.value}</div>
                {card.action && (
                  <Link to={card.action.to} className="inline-flex items-center gap-1.5 text-sm font-medium text-primary-600 hover:text-primary-700 transition-colors">
                    {card.action.label} <ArrowRight size={14} />
                  </Link>
                )}
              </motion.div>
            )
          })}
        </div>
      )}

      {/* Profile preview card */}
      {isOnboarded && (
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
          className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-bold text-gray-900 flex items-center gap-2">
              <Eye size={18} className="text-primary-500" />
              {t('provider.galleryPreview')}
            </h2>
            <Link to={`/${loc}/provider/profile`} className="text-sm text-primary-600 hover:text-primary-700 font-medium transition-colors">
              Edit Profile →
            </Link>
          </div>
          <div className="flex items-start gap-4 p-4 bg-gray-50 rounded-xl">
            <div className="w-14 h-14 bg-gradient-to-br from-primary-400 to-accent-500 rounded-xl flex items-center justify-center text-white font-bold text-xl flex-shrink-0">
              {myProfile.organizationName[0]}
            </div>
            <div className="flex-grow">
              <p className="font-semibold text-gray-900">{myProfile.organizationName}</p>
              <p className="text-sm text-gray-500 capitalize">{myProfile.providerType.replace('_', ' ')} · {myProfile.city}</p>
              <div className="mt-2">
                <StatusBadge status={myProfile.approvalStatus} />
                {myProfile.approvalStatus === 'pending' && (
                  <p className="text-xs text-gray-400 mt-2">Your profile is awaiting admin approval before appearing in the gallery.</p>
                )}
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  )
}
