import { useState } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'
import { Mail, Lock, Eye, EyeOff, AlertCircle, Chrome, FlaskConical } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'

const MOCK_ACCOUNTS = [
  { email: 'patient@test.com', role: 'Patient', color: 'bg-amber-500' },
  { email: 'provider@test.com', role: 'Provider', color: 'bg-primary-500' },
  { email: 'admin@test.com', role: 'Admin', color: 'bg-purple-500' },
]

export default function Login() {
  const { t } = useTranslation('auth')
  const { login, loginWithGoogle, isMockMode } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const from = (location.state as any)?.from?.pathname || '/en/'

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [googleLoading, setGoogleLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      await login(email, password)
      navigate(from, { replace: true })
    } catch (err: any) {
      const code = err?.code || ''
      if (code.includes('invalid-credential') || code.includes('wrong-password') || code.includes('user-not-found')) {
        setError(t('login.errors.invalidCredentials'))
      } else if (code.includes('too-many-requests')) {
        setError(t('login.errors.tooManyAttempts'))
      } else {
        setError(err.message || 'An error occurred')
      }
    } finally {
      setLoading(false)
    }
  }

  const handleGoogle = async () => {
    setError('')
    setGoogleLoading(true)
    try {
      await loginWithGoogle()
      navigate(from, { replace: true })
    } catch (err: any) {
      setError(err.message || 'Google sign-in failed')
    } finally {
      setGoogleLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-primary-900 to-secondary-900 flex items-center justify-center p-4 relative overflow-hidden">
      {/* Decorative orbs */}
      <div className="absolute top-20 left-10 w-64 h-64 bg-primary-500/15 rounded-full blur-3xl animate-float" />
      <div className="absolute bottom-20 right-10 w-80 h-80 bg-accent-500/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '3s' }} />

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md relative z-10"
      >
        {/* Logo */}
        <div className="text-center mb-8">
          <Link to="/en/">
            <div className="w-16 h-16 bg-gradient-to-br from-primary-400 to-accent-500 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg shadow-primary-500/30">
              <span className="text-white font-bold text-xl">CL4C</span>
            </div>
          </Link>
          <h1 className="text-2xl font-bold text-white">{t('login.title')}</h1>
          <p className="text-gray-400 text-sm mt-1">{t('login.subtitle')}</p>
        </div>

        {/* Mock mode banner */}
        {isMockMode && (
          <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }}
            className="mb-4 bg-amber-500/15 border border-amber-400/30 rounded-2xl p-4">
            <div className="flex items-center gap-2 mb-3">
              <FlaskConical size={16} className="text-amber-400 flex-shrink-0" />
              <span className="text-amber-300 text-xs font-semibold uppercase tracking-wide">Mock Mode — No Firebase needed</span>
            </div>
            <div className="flex flex-col gap-2">
              {MOCK_ACCOUNTS.map((acc) => (
                <button key={acc.email} onClick={async () => {
                  setEmail(acc.email); setPassword('password')
                  setLoading(true)
                  try { await login(acc.email, 'password'); navigate(from, { replace: true }) }
                  catch (err: any) { setError(err.message) }
                  finally { setLoading(false) }
                }}
                  className="flex items-center gap-3 px-3 py-2 bg-white/8 hover:bg-white/14 border border-white/10 rounded-xl transition-all text-left group">
                  <div className={`w-6 h-6 ${acc.color} rounded-lg flex-shrink-0`} />
                  <div>
                    <p className="text-white text-xs font-semibold">Sign in as {acc.role}</p>
                    <p className="text-gray-400 text-xs">{acc.email}</p>
                  </div>
                  <span className="ml-auto text-gray-500 group-hover:text-white text-xs transition-colors">→</span>
                </button>
              ))}
            </div>
          </motion.div>
        )}

        {/* Card */}
        <div className="bg-white/8 backdrop-blur-xl border border-white/12 rounded-2xl p-8">
          {/* Error */}
          {error && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex items-center gap-2 bg-red-500/15 border border-red-400/20 rounded-xl p-3 mb-6 text-sm text-red-300"
            >
              <AlertCircle size={16} className="flex-shrink-0" />
              <span>{error}</span>
            </motion.div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Email */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1.5">{t('login.email')}</label>
              <div className="relative">
                <Mail size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-500" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="w-full bg-white border border-gray-200 text-gray-900 placeholder-gray-400 pl-10 pr-4 py-3 rounded-xl focus:ring-2 focus:ring-primary-500/40 focus:border-primary-500 focus:outline-none transition-all text-sm"
                  placeholder="you@example.com"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="text-sm font-medium text-gray-300">{t('login.password')}</label>
                <Link to="/forgot-password" className="text-xs text-primary-400 hover:text-primary-300 transition-colors">
                  {t('login.forgotPassword')}
                </Link>
              </div>
              <div className="relative">
                <Lock size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-500" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="w-full bg-white border border-gray-200 text-gray-900 placeholder-gray-400 pl-10 pr-10 py-3 rounded-xl focus:ring-2 focus:ring-primary-500/40 focus:border-primary-500 focus:outline-none transition-all text-sm"
                  placeholder="••••••••"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-300 transition-colors"
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            {/* Submit */}
            <motion.button
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              disabled={loading}
              className="w-full bg-gradient-to-r from-primary-500 to-accent-500 text-white font-semibold py-3 rounded-xl shadow-lg shadow-primary-500/25 disabled:opacity-50 disabled:cursor-not-allowed transition-all mt-2"
            >
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Signing in...
                </span>
              ) : t('login.submit')}
            </motion.button>
          </form>

          {/* Divider */}
          <div className="flex items-center gap-3 my-5">
            <div className="flex-grow h-px bg-white/10" />
            <span className="text-xs text-gray-500">{t('login.orContinueWith')}</span>
            <div className="flex-grow h-px bg-white/10" />
          </div>

          {/* Google */}
          <motion.button
            whileHover={{ scale: 1.01 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleGoogle}
            disabled={googleLoading}
            className="w-full flex items-center justify-center gap-2 bg-white/8 border border-white/12 text-white py-3 rounded-xl hover:bg-white/12 transition-all font-medium text-sm disabled:opacity-50"
          >
            <Chrome size={18} />
            {googleLoading ? 'Connecting...' : t('login.google')}
          </motion.button>

          {/* Register link */}
          <p className="text-center text-sm text-gray-500 mt-6">
            {t('login.noAccount')}{' '}
            <Link to="/register" className="text-primary-400 hover:text-primary-300 font-medium transition-colors">
              {t('login.register')}
            </Link>
          </p>
        </div>
      </motion.div>
    </div>
  )
}
