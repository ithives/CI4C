import { useState } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'
import { Mail, Lock, Eye, EyeOff, Building2, User, AlertCircle, CheckCircle } from 'lucide-react'
import { mockInvitations } from '../../lib/mockApi'
import { useAuth } from '../../context/AuthContext'

export default function InviteAccept() {
  const { token } = useParams<{ token: string }>()
  const { t } = useTranslation('auth')
  const { register } = useAuth()
  const navigate = useNavigate()

  const invitation = mockInvitations.find((inv) => inv.token === token)

  const [name, setName] = useState(invitation?.name || '')
  const [email] = useState(invitation?.email || '')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  if (!invitation) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-primary-900 to-secondary-900 flex items-center justify-center p-4">
        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="text-center">
          <div className="w-20 h-20 bg-red-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
            <AlertCircle className="w-10 h-10 text-red-400" />
          </div>
          <h2 className="text-2xl font-bold text-white mb-3">{t('invite.invalidToken')}</h2>
          <Link to="/en/" className="text-primary-400 hover:text-primary-300 font-medium transition-colors">
            {t('unauthorized.backHome')}
          </Link>
        </motion.div>
      </div>
    )
  }

  if (invitation.status === 'accepted') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-primary-900 to-secondary-900 flex items-center justify-center p-4">
        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="text-center">
          <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-10 h-10 text-green-400" />
          </div>
          <h2 className="text-2xl font-bold text-white mb-3">{t('invite.alreadyAccepted')}</h2>
          <Link to="/login" className="text-primary-400 hover:text-primary-300 font-medium transition-colors">
            Sign in to your account
          </Link>
        </motion.div>
      </div>
    )
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    if (password.length < 8) { setError(t('register.errors.weakPassword')); return }
    setLoading(true)
    try {
      await register(email, password, name)
      navigate('/en/provider/dashboard', { replace: true })
    } catch (err: any) {
      setError(err.message || 'Registration failed')
    } finally {
      setLoading(false)
    }
  }

  const providerTypeLabels: Record<string, string> = {
    school: 'School',
    hospital: 'Hospital',
    clinic: 'Clinic',
    rehabilitation_center: 'Rehabilitation Center',
    individual_therapist: 'Individual Therapist',
    home_care: 'Home Care',
    training_center: 'Training Center',
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-primary-900 to-secondary-900 flex items-center justify-center p-4 relative overflow-hidden">
      <div className="absolute top-10 left-10 w-64 h-64 bg-accent-500/15 rounded-full blur-3xl animate-float" />
      <div className="absolute bottom-10 right-10 w-72 h-72 bg-secondary-500/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '2.5s' }} />

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md relative z-10"
      >
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-gradient-to-br from-accent-400 to-primary-500 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg shadow-accent-500/30">
            <Building2 className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-2xl font-bold text-white">{t('invite.title')}</h1>
          <p className="text-gray-400 text-sm mt-1">{t('invite.subtitle')}</p>
        </div>

        {/* Invite badge */}
        <div className="bg-accent-500/15 border border-accent-400/20 rounded-xl p-4 mb-6 flex items-center gap-3">
          <div className="w-10 h-10 bg-accent-500/20 rounded-lg flex items-center justify-center flex-shrink-0">
            <Building2 size={18} className="text-accent-400" />
          </div>
          <div>
            <p className="text-xs text-accent-300 font-medium">{t('invite.invitedAs')}</p>
            <p className="text-white font-semibold">{providerTypeLabels[invitation.providerType] || invitation.providerType}</p>
          </div>
        </div>

        <div className="bg-white/8 backdrop-blur-xl border border-white/12 rounded-2xl p-8">
          {error && (
            <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }}
              className="flex items-center gap-2 bg-red-500/15 border border-red-400/20 rounded-xl p-3 mb-6 text-sm text-red-300">
              <AlertCircle size={16} /><span>{error}</span>
            </motion.div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1.5">Organization / Full Name</label>
              <div className="relative">
                <User size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-500" />
                <input type="text" value={name} onChange={(e) => setName(e.target.value)} required
                  className="w-full bg-white/8 border border-white/12 text-white placeholder-gray-500 pl-10 pr-4 py-3 rounded-xl focus:ring-2 focus:ring-accent-500/50 focus:outline-none transition-all text-sm" />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1.5">Email Address</label>
              <div className="relative">
                <Mail size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-500" />
                <input type="email" value={email} readOnly
                  className="w-full bg-white/5 border border-white/8 text-gray-400 pl-10 pr-4 py-3 rounded-xl text-sm cursor-not-allowed" />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1.5">Create Password</label>
              <div className="relative">
                <Lock size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-500" />
                <input type={showPassword ? 'text' : 'password'} value={password} onChange={(e) => setPassword(e.target.value)} required
                  className="w-full bg-white/8 border border-white/12 text-white placeholder-gray-500 pl-10 pr-10 py-3 rounded-xl focus:ring-2 focus:ring-accent-500/50 focus:outline-none transition-all text-sm"
                  placeholder="Min. 8 characters" />
                <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-300">
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            <motion.button whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.98 }} type="submit" disabled={loading}
              className="w-full bg-gradient-to-r from-accent-500 to-primary-500 text-white font-semibold py-3 rounded-xl shadow-lg disabled:opacity-50 mt-2">
              {loading
                ? <span className="flex items-center justify-center gap-2"><span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />Creating account...</span>
                : 'Complete Registration'}
            </motion.button>
          </form>
        </div>
      </motion.div>
    </div>
  )
}
