import { useTranslation } from 'react-i18next'
import { Link, useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Users, Building2, Mail, TrendingUp, ArrowRight, Clock, CheckCircle } from 'lucide-react'
import { mockAdminStats, mockPatients, mockProviders } from '../../lib/mockApi'

export default function AdminDashboard() {
  const { t } = useTranslation('dashboard')
  const { locale } = useParams<{ locale: string }>()
  const loc = locale || 'en'

  const stats = mockAdminStats

  const statCards = [
    { icon: Users, label: t('admin.pendingPatients'), value: stats.pendingPatients, color: 'text-amber-600', bg: 'bg-amber-50', border: 'border-amber-200', to: `/${loc}/admin/patients` },
    { icon: Building2, label: t('admin.pendingProviders'), value: stats.pendingProviders, color: 'text-primary-600', bg: 'bg-primary-50', border: 'border-primary-200', to: `/${loc}/admin/providers` },
    { icon: Mail, label: t('admin.activeInvitations'), value: stats.activeInvitations, color: 'text-secondary-600', bg: 'bg-secondary-50', border: 'border-secondary-200', to: `/${loc}/admin/invitations` },
    { icon: TrendingUp, label: t('admin.totalUsers'), value: stats.totalUsers, color: 'text-accent-600', bg: 'bg-accent-50', border: 'border-accent-200', to: null },
  ]

  const pendingItems = [
    ...mockPatients.filter((p) => p.approvalStatus === 'pending').map((p) => ({
      id: p.id, type: 'patient' as const,
      name: p.intakeData.child.fullName,
      sub: `Guardian: ${p.intakeData.guardian.name}`,
      submittedAt: p.submittedAt,
      to: `/${loc}/admin/patients`,
    })),
    ...mockProviders.filter((p) => p.approvalStatus === 'pending').map((p) => ({
      id: p.id, type: 'provider' as const,
      name: p.organizationName,
      sub: `${p.providerType.replace('_', ' ')} · ${p.city}`,
      submittedAt: p.createdAt,
      to: `/${loc}/admin/providers`,
    })),
  ].sort((a, b) => new Date(b.submittedAt).getTime() - new Date(a.submittedAt).getTime())

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">{t('admin.title')}</h1>
        <p className="text-gray-500 mt-1">{t('admin.welcome')}</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {statCards.map((card, i) => {
          const Icon = card.icon
          const inner = (
            <motion.div key={i} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.07 }}
              className={`bg-white rounded-2xl border ${card.border} p-5 shadow-sm hover:shadow-md transition-all cursor-pointer`}>
              <div className={`w-11 h-11 ${card.bg} rounded-xl flex items-center justify-center mb-3`}>
                <Icon size={22} className={card.color} />
              </div>
              <p className="text-3xl font-bold text-gray-900 mb-1">{card.value}</p>
              <p className="text-xs text-gray-500 font-medium">{card.label}</p>
            </motion.div>
          )
          return card.to ? <Link key={i} to={card.to}>{inner}</Link> : <div key={i}>{inner}</div>
        })}
      </div>

      {/* Pending approvals */}
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
        className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
        <div className="flex items-center justify-between mb-5">
          <h2 className="font-bold text-gray-900 flex items-center gap-2">
            <Clock size={18} className="text-amber-500" />
            {t('admin.pendingApprovals')}
            {pendingItems.length > 0 && (
              <span className="ml-2 px-2 py-0.5 bg-amber-100 text-amber-700 rounded-full text-xs font-semibold">{pendingItems.length}</span>
            )}
          </h2>
          <div className="flex gap-2">
            <Link to={`/${loc}/admin/patients`} className="text-xs text-primary-600 hover:text-primary-700 font-medium transition-colors">Patients →</Link>
            <Link to={`/${loc}/admin/providers`} className="text-xs text-primary-600 hover:text-primary-700 font-medium transition-colors ml-4">Providers →</Link>
          </div>
        </div>

        {pendingItems.length === 0 ? (
          <div className="text-center py-10">
            <CheckCircle size={36} className="text-green-400 mx-auto mb-3" />
            <p className="text-gray-500 text-sm">{t('admin.noApprovals')}</p>
          </div>
        ) : (
          <div className="space-y-3">
            {pendingItems.map((item) => (
              <Link key={item.id} to={item.to}>
                <motion.div whileHover={{ x: 4 }}
                  className="flex items-center gap-4 p-4 bg-gray-50 rounded-xl hover:bg-primary-50 transition-colors group">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${item.type === 'patient' ? 'bg-amber-100' : 'bg-primary-100'}`}>
                    {item.type === 'patient' ? <Users size={18} className="text-amber-600" /> : <Building2 size={18} className="text-primary-600" />}
                  </div>
                  <div className="flex-grow">
                    <p className="font-semibold text-sm text-gray-900">{item.name}</p>
                    <p className="text-xs text-gray-500">{item.sub}</p>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-amber-100 text-amber-700 rounded-full text-xs font-medium">
                      <Clock size={10} /> Pending
                    </span>
                    <p className="text-xs text-gray-400 mt-1">{new Date(item.submittedAt).toLocaleDateString()}</p>
                  </div>
                  <ArrowRight size={16} className="text-gray-300 group-hover:text-primary-500 transition-colors" />
                </motion.div>
              </Link>
            ))}
          </div>
        )}
      </motion.div>

      {/* Quick links */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
        {[
          { label: 'Manage Patients', icon: Users, to: `/${loc}/admin/patients`, color: 'from-amber-500 to-orange-500' },
          { label: 'Manage Providers', icon: Building2, to: `/${loc}/admin/providers`, color: 'from-primary-500 to-secondary-500' },
          { label: 'Send Invitations', icon: Mail, to: `/${loc}/admin/invitations`, color: 'from-secondary-500 to-accent-500' },
        ].map((item, i) => {
          const Icon = item.icon
          return (
            <motion.div key={i} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 + i * 0.07 }}>
              <Link to={item.to}
                className={`flex items-center justify-between p-4 bg-gradient-to-r ${item.color} rounded-xl text-white hover:shadow-lg transition-all group`}>
                <div className="flex items-center gap-3">
                  <Icon size={20} />
                  <span className="font-semibold text-sm">{item.label}</span>
                </div>
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </motion.div>
          )
        })}
      </div>
    </div>
  )
}
