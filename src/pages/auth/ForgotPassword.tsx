import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'
import { Mail, AlertCircle, CheckCircle, ArrowLeft } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'

export default function ForgotPassword() {
  const { t } = useTranslation('auth')
  const { resetPassword } = useAuth()
  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      await resetPassword(email)
      setSuccess(true)
    } catch (err: any) {
      setError(err.message || 'Failed to send reset email')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-primary-900 to-secondary-900 flex items-center justify-center p-4 relative overflow-hidden">
      <div className="absolute top-20 left-10 w-64 h-64 bg-primary-500/15 rounded-full blur-3xl animate-float" />

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md relative z-10"
      >
        <div className="text-center mb-8">
          <Link to="/en/">
            <div className="w-16 h-16 bg-gradient-to-br from-primary-400 to-accent-500 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg shadow-primary-500/30">
              <span className="text-white font-bold text-xl">CL4C</span>
            </div>
          </Link>
          <h1 className="text-2xl font-bold text-white">{t('forgotPassword.title')}</h1>
          <p className="text-gray-400 text-sm mt-1">{t('forgotPassword.subtitle')}</p>
        </div>

        <div className="bg-white/8 backdrop-blur-xl border border-white/12 rounded-2xl p-8">
          {success ? (
            <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="text-center py-4">
              <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="w-8 h-8 text-green-400" />
              </div>
              <p className="text-white font-semibold mb-2">{t('forgotPassword.successMessage')}</p>
              <p className="text-gray-400 text-sm mb-6">{email}</p>
              <Link to="/login" className="text-primary-400 hover:text-primary-300 font-medium text-sm transition-colors">
                {t('forgotPassword.backToLogin')}
              </Link>
            </motion.div>
          ) : (
            <>
              {error && (
                <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }}
                  className="flex items-center gap-2 bg-red-500/15 border border-red-400/20 rounded-xl p-3 mb-6 text-sm text-red-300">
                  <AlertCircle size={16} /><span>{error}</span>
                </motion.div>
              )}
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-1.5">{t('forgotPassword.email')}</label>
                  <div className="relative">
                    <Mail size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-500" />
                    <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required
                      className="w-full bg-white/8 border border-white/12 text-white placeholder-gray-500 pl-10 pr-4 py-3 rounded-xl focus:ring-2 focus:ring-primary-500/50 focus:border-primary-500/50 focus:outline-none transition-all text-sm"
                      placeholder="you@example.com" />
                  </div>
                </div>
                <motion.button whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.98 }} type="submit" disabled={loading}
                  className="w-full bg-gradient-to-r from-primary-500 to-accent-500 text-white font-semibold py-3 rounded-xl shadow-lg shadow-primary-500/25 disabled:opacity-50">
                  {loading ? <span className="flex items-center justify-center gap-2"><span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />Sending...</span> : t('forgotPassword.submit')}
                </motion.button>
              </form>
              <div className="mt-6 text-center">
                <Link to="/login" className="flex items-center justify-center gap-1.5 text-sm text-gray-400 hover:text-gray-300 transition-colors">
                  <ArrowLeft size={14} />{t('forgotPassword.backToLogin')}
                </Link>
              </div>
            </>
          )}
        </div>
      </motion.div>
    </div>
  )
}
