import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'
import { Mail, Lock, Eye, EyeOff, User, AlertCircle, Chrome } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'

export default function Register() {
  const { t } = useTranslation('auth')
  const { register, loginWithGoogle } = useAuth()
  const navigate = useNavigate()

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [googleLoading, setGoogleLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    if (password !== confirmPassword) { setError(t('register.errors.passwordMismatch')); return }
    if (password.length < 8) { setError(t('register.errors.weakPassword')); return }
    setLoading(true)
    try {
      await register(email, password, name)
      navigate('/en/patient/intake', { replace: true })
    } catch (err: any) {
      const code = err?.code || ''
      if (code.includes('email-already-in-use')) setError(t('register.errors.emailInUse'))
      else setError(err.message || 'Registration failed')
    } finally {
      setLoading(false)
    }
  }

  const handleGoogle = async () => {
    setError('')
    setGoogleLoading(true)
    try {
      await loginWithGoogle()
      navigate('/en/patient/intake', { replace: true })
    } catch (err: any) {
      setError(err.message || 'Google sign-in failed')
    } finally {
      setGoogleLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-primary-900 to-secondary-900 flex items-center justify-center p-4 relative overflow-hidden">
      <div className="absolute top-10 right-20 w-72 h-72 bg-secondary-500/15 rounded-full blur-3xl animate-float" />
      <div className="absolute bottom-10 left-10 w-64 h-64 bg-primary-500/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }} />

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
          <h1 className="text-2xl font-bold text-white">{t('register.title')}</h1>
          <p className="text-gray-400 text-sm mt-1">{t('register.subtitle')}</p>
        </div>

        <div className="bg-white/8 backdrop-blur-xl border border-white/12 rounded-2xl p-8">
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
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1.5">{t('register.fullName')}</label>
              <div className="relative">
                <User size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-500" />
                <input type="text" value={name} onChange={(e) => setName(e.target.value)} required
                  className="w-full bg-white border border-gray-200 text-gray-900 placeholder-gray-400 pl-10 pr-4 py-3 rounded-xl focus:ring-2 focus:ring-primary-500/40 focus:border-primary-500 focus:outline-none transition-all text-sm"
                  placeholder="Your full name" />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1.5">{t('register.email')}</label>
              <div className="relative">
                <Mail size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-500" />
                <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required
                  className="w-full bg-white border border-gray-200 text-gray-900 placeholder-gray-400 pl-10 pr-4 py-3 rounded-xl focus:ring-2 focus:ring-primary-500/40 focus:border-primary-500 focus:outline-none transition-all text-sm"
                  placeholder="you@example.com" />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1.5">{t('register.password')}</label>
              <div className="relative">
                <Lock size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-500" />
                <input type={showPassword ? 'text' : 'password'} value={password} onChange={(e) => setPassword(e.target.value)} required
                  className="w-full bg-white border border-gray-200 text-gray-900 placeholder-gray-400 pl-10 pr-10 py-3 rounded-xl focus:ring-2 focus:ring-primary-500/40 focus:border-primary-500 focus:outline-none transition-all text-sm"
                  placeholder="Min. 8 characters" />
                <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-300">
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1.5">{t('register.confirmPassword')}</label>
              <div className="relative">
                <Lock size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-500" />
                <input type={showPassword ? 'text' : 'password'} value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} required
                  className="w-full bg-white border border-gray-200 text-gray-900 placeholder-gray-400 pl-10 pr-4 py-3 rounded-xl focus:ring-2 focus:ring-primary-500/40 focus:border-primary-500 focus:outline-none transition-all text-sm"
                  placeholder="Repeat password" />
              </div>
            </div>

            <motion.button whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.98 }} type="submit" disabled={loading}
              className="w-full bg-gradient-to-r from-primary-500 to-accent-500 text-white font-semibold py-3 rounded-xl shadow-lg shadow-primary-500/25 disabled:opacity-50 mt-2">
              {loading ? <span className="flex items-center justify-center gap-2"><span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />Creating account...</span> : t('register.submit')}
            </motion.button>
          </form>

          <div className="flex items-center gap-3 my-5">
            <div className="flex-grow h-px bg-white/10" />
            <span className="text-xs text-gray-500">{t('login.orContinueWith')}</span>
            <div className="flex-grow h-px bg-white/10" />
          </div>

          <motion.button whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.98 }} onClick={handleGoogle} disabled={googleLoading}
            className="w-full flex items-center justify-center gap-2 bg-white/8 border border-white/12 text-white py-3 rounded-xl hover:bg-white/12 transition-all font-medium text-sm disabled:opacity-50">
            <Chrome size={18} />
            {googleLoading ? 'Connecting...' : t('login.google')}
          </motion.button>

          <p className="text-center text-sm text-gray-500 mt-6">
            {t('register.haveAccount')}{' '}
            <Link to="/login" className="text-primary-400 hover:text-primary-300 font-medium transition-colors">{t('register.login')}</Link>
          </p>
        </div>
      </motion.div>
    </div>
  )
}
