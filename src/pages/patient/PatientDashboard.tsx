import { useTranslation } from 'react-i18next'
import { Link, useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FileText, Upload, Brain, CheckCircle, Clock, XCircle, AlertCircle, ArrowRight } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import { mockPatients } from '../../lib/mockApi'

function StatusBadge({ status }: { status: 'pending' | 'approved' | 'rejected' | null }) {
  if (!status) return <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-600"><AlertCircle size={11} />Not Submitted</span>
  const map = {
    pending: { bg: 'bg-amber-100', text: 'text-amber-700', icon: <Clock size={11} />, label: 'Pending Review' },
    approved: { bg: 'bg-green-100', text: 'text-green-700', icon: <CheckCircle size={11} />, label: 'Approved' },
    rejected: { bg: 'bg-red-100', text: 'text-red-700', icon: <XCircle size={11} />, label: 'Rejected' },
  }
  const s = map[status]
  return <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium ${s.bg} ${s.text}`}>{s.icon}{s.label}</span>
}

export default function PatientDashboard() {
  const { t } = useTranslation('dashboard')
  const { user } = useAuth()
  const { locale } = useParams<{ locale: string }>()
  const loc = locale || 'en'

  const myRecord = mockPatients.find((p) => p.userId === user?.uid) || mockPatients[0]
  const intakeStatus = myRecord?.approvalStatus ?? null

  const cards = [
    {
      icon: FileText,
      color: 'from-primary-500 to-primary-600',
      bgColor: 'bg-primary-50',
      iconColor: 'text-primary-600',
      title: t('patient.intakeStatus'),
      desc: t('patient.intakeStatusDesc'),
      action: myRecord ? null : { label: t('patient.startIntake'), to: `/${loc}/patient/intake` },
      badge: <StatusBadge status={intakeStatus} />,
    },
    {
      icon: Upload,
      color: 'from-accent-500 to-accent-600',
      bgColor: 'bg-accent-50',
      iconColor: 'text-accent-600',
      title: t('patient.documents'),
      desc: myRecord?.intakeData.documents.length ? `${myRecord.intakeData.documents.length} document(s) on file` : t('patient.noDocuments'),
      action: { label: t('patient.uploadDocument'), to: `/${loc}/patient/documents` },
    },
    {
      icon: Brain,
      color: 'from-secondary-500 to-secondary-600',
      bgColor: 'bg-secondary-50',
      iconColor: 'text-secondary-600',
      title: t('patient.assessments'),
      desc: t('patient.noAssessments'),
      action: { label: t('patient.startAssessment'), to: `/${loc}/assessment` },
    },
  ]

  return (
    <div>
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">{t('patient.title')}</h1>
        <p className="text-gray-500 mt-1">{t('patient.welcome')}</p>
      </div>

      {/* Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-8">
        {cards.map((card, i) => {
          const Icon = card.icon
          return (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
              className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className={`w-11 h-11 ${card.bgColor} rounded-xl flex items-center justify-center mb-4`}>
                <Icon size={22} className={card.iconColor} />
              </div>
              <h3 className="font-semibold text-gray-900 mb-1">{card.title}</h3>
              <p className="text-sm text-gray-500 mb-4">{card.desc}</p>
              {card.badge && <div className="mb-4">{card.badge}</div>}
              {card.action && (
                <Link to={card.action.to} className="inline-flex items-center gap-1.5 text-sm font-medium text-primary-600 hover:text-primary-700 transition-colors">
                  {card.action.label} <ArrowRight size={14} />
                </Link>
              )}
            </motion.div>
          )
        })}
      </div>

      {/* Intake status detail */}
      {myRecord && (
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
          className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
          <h2 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
            <FileText size={18} className="text-primary-500" />
            {t('patient.intakeStatus')}
          </h2>
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div>
              <p className="text-sm text-gray-500">{t('common.submittedOn')} {new Date(myRecord.submittedAt).toLocaleDateString()}</p>
              {myRecord.reviewedAt && <p className="text-sm text-gray-500">{t('common.reviewedOn')} {new Date(myRecord.reviewedAt).toLocaleDateString()}</p>}
            </div>
            <StatusBadge status={myRecord.approvalStatus} />
          </div>
          {myRecord.approvalStatus === 'pending' && (
            <div className="mt-4 bg-amber-50 border border-amber-200 rounded-xl p-3 text-sm text-amber-700">
              Your intake form is currently under review. Our team will contact you within 24-48 hours.
            </div>
          )}
          {myRecord.approvalStatus === 'approved' && (
            <div className="mt-4 bg-green-50 border border-green-200 rounded-xl p-3 text-sm text-green-700">
              Your intake has been approved! Our team will reach out to schedule your first session.
            </div>
          )}
        </motion.div>
      )}

      {!myRecord && (
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
          className="bg-gradient-to-br from-primary-50 to-accent-50 border border-primary-200 rounded-2xl p-8 text-center">
          <FileText size={40} className="text-primary-400 mx-auto mb-4" />
          <h3 className="font-bold text-gray-900 mb-2">{t('patient.noIntake')}</h3>
          <p className="text-gray-500 text-sm mb-5">Complete your intake form to get started with CI4C services.</p>
          <Link to={`/${loc}/patient/intake`}
            className="inline-flex items-center gap-2 bg-gradient-to-r from-primary-500 to-accent-500 text-white font-semibold px-6 py-3 rounded-xl shadow-lg shadow-primary-500/25 hover:shadow-xl transition-all">
            {t('patient.startIntake')} <ArrowRight size={16} />
          </Link>
        </motion.div>
      )}
    </div>
  )
}
