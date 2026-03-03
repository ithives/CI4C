import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { motion, AnimatePresence } from 'framer-motion'
import { Mail, Plus, Clock, CheckCircle, XCircle, Copy, Send, X } from 'lucide-react'
import { mockInvitations } from '../../lib/mockApi'
import type { ProviderInvitation } from '../../types/provider'
import { PROVIDER_TYPES } from '../../lib/constants'

const TYPE_LABELS: Record<string, string> = {
  school: 'School', hospital: 'Hospital', clinic: 'Clinic',
  rehabilitation_center: 'Rehabilitation Center', individual_therapist: 'Individual Therapist',
  home_care: 'Home Care', training_center: 'Training Center',
}

function StatusBadge({ status }: { status: ProviderInvitation['status'] }) {
  const map = {
    pending: { bg: 'bg-amber-100', text: 'text-amber-700', icon: <Clock size={11} />, label: 'Pending' },
    accepted: { bg: 'bg-green-100', text: 'text-green-700', icon: <CheckCircle size={11} />, label: 'Accepted' },
    expired: { bg: 'bg-gray-100', text: 'text-gray-600', icon: <XCircle size={11} />, label: 'Expired' },
  }
  const s = map[status]
  return <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium ${s.bg} ${s.text}`}>{s.icon}{s.label}</span>
}

export default function AdminInvitations() {
  const { t } = useTranslation('admin')
  const [invitations, setInvitations] = useState<ProviderInvitation[]>(mockInvitations)
  const [showForm, setShowForm] = useState(false)
  const [copiedId, setCopiedId] = useState<string | null>(null)
  const [sending, setSending] = useState(false)
  const [successMsg, setSuccessMsg] = useState('')

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [providerType, setProviderType] = useState('clinic')

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault()
    setSending(true)
    await new Promise((r) => setTimeout(r, 1200))
    const newInv: ProviderInvitation = {
      id: `inv_${Date.now()}`,
      email, name,
      providerType: providerType as any,
      token: `inv_token_${Math.random().toString(36).slice(2)}`,
      status: 'pending',
      sentAt: new Date().toISOString(),
      expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
    }
    setInvitations((prev) => [newInv, ...prev])
    setSuccessMsg(t('invitations.form.successMessage', { email }))
    setName(''); setEmail(''); setProviderType('clinic')
    setShowForm(false)
    setSending(false)
    setTimeout(() => setSuccessMsg(''), 4000)
  }

  const copyLink = (token: string, id: string) => {
    const link = `${window.location.origin}/invite/${token}`
    navigator.clipboard.writeText(link)
    setCopiedId(id)
    setTimeout(() => setCopiedId(null), 2000)
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
            <Mail size={22} className="text-secondary-500" />
            {t('invitations.title')}
          </h1>
          <p className="text-gray-500 mt-1 text-sm">{t('invitations.subtitle')}</p>
        </div>
        <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
          onClick={() => setShowForm(true)}
          className="flex items-center gap-2 bg-gradient-to-r from-secondary-500 to-accent-500 text-white font-semibold px-5 py-2.5 rounded-xl shadow-lg shadow-secondary-500/25 text-sm">
          <Plus size={16} /> {t('invitations.sendInvite')}
        </motion.button>
      </div>

      {/* Success message */}
      <AnimatePresence>
        {successMsg && (
          <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
            className="bg-green-50 border border-green-200 rounded-xl p-4 mb-5 flex items-center gap-2 text-sm text-green-700">
            <CheckCircle size={16} className="flex-shrink-0" /> {successMsg}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Invitations list */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-100">
                <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase">{t('invitations.columns.name')}</th>
                <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase hidden md:table-cell">{t('invitations.columns.type')}</th>
                <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase hidden sm:table-cell">{t('invitations.columns.sentAt')}</th>
                <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase">{t('invitations.columns.status')}</th>
                <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody>
              {invitations.length === 0 ? (
                <tr><td colSpan={5} className="text-center py-12 text-gray-400 text-sm">No invitations sent yet</td></tr>
              ) : (
                invitations.map((inv) => (
                  <tr key={inv.id} className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
                    <td className="px-5 py-4">
                      <p className="font-semibold text-gray-900">{inv.name}</p>
                      <p className="text-xs text-gray-400">{inv.email}</p>
                    </td>
                    <td className="px-5 py-4 hidden md:table-cell">
                      <span className="px-2.5 py-1 bg-secondary-50 text-secondary-700 rounded-full text-xs font-medium">
                        {TYPE_LABELS[inv.providerType] || inv.providerType}
                      </span>
                    </td>
                    <td className="px-5 py-4 hidden sm:table-cell text-gray-500 text-xs">{new Date(inv.sentAt).toLocaleDateString()}</td>
                    <td className="px-5 py-4"><StatusBadge status={inv.status} /></td>
                    <td className="px-5 py-4">
                      {inv.status === 'pending' && (
                        <button onClick={() => copyLink(inv.token, inv.id)}
                          className="flex items-center gap-1.5 px-3 py-1.5 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg text-xs font-medium transition-colors">
                          {copiedId === inv.id ? <><CheckCircle size={13} className="text-green-500" />{t('invitations.linkCopied')}</> : <><Copy size={13} />{t('invitations.copyLink')}</>}
                        </button>
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Send invitation modal */}
      <AnimatePresence>
        {showForm && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 bg-black/50 z-40" onClick={() => setShowForm(false)} />
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }}
              className="fixed inset-x-4 top-1/2 -translate-y-1/2 md:inset-x-auto md:left-1/2 md:-translate-x-1/2 md:w-full md:max-w-md bg-white rounded-2xl shadow-2xl z-50 p-6">
              <div className="flex items-center justify-between mb-5">
                <h3 className="font-bold text-gray-900 text-lg flex items-center gap-2"><Send size={18} className="text-secondary-500" />{t('invitations.sendInvite')}</h3>
                <button onClick={() => setShowForm(false)} className="p-2 hover:bg-gray-100 rounded-xl transition-colors text-gray-500"><X size={16} /></button>
              </div>
              <form onSubmit={handleSend} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">{t('invitations.form.name')} <span className="text-red-500">*</span></label>
                  <input type="text" value={name} onChange={(e) => setName(e.target.value)} required
                    className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:ring-2 focus:ring-secondary-500/30 focus:border-secondary-500 outline-none transition-all" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">{t('invitations.form.email')} <span className="text-red-500">*</span></label>
                  <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required
                    className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:ring-2 focus:ring-secondary-500/30 focus:border-secondary-500 outline-none transition-all" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">{t('invitations.form.type')} <span className="text-red-500">*</span></label>
                  <select value={providerType} onChange={(e) => setProviderType(e.target.value)}
                    className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:ring-2 focus:ring-secondary-500/30 focus:border-secondary-500 outline-none transition-all bg-white">
                    {PROVIDER_TYPES.map((t) => <option key={t} value={t}>{TYPE_LABELS[t]}</option>)}
                  </select>
                </div>
                <motion.button whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.98 }} type="submit" disabled={sending}
                  className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-secondary-500 to-accent-500 text-white font-semibold py-3 rounded-xl shadow-lg disabled:opacity-60 text-sm">
                  {sending ? <><span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />{t('invitations.form.sending')}</> : <><Send size={16} />{t('invitations.form.send')}</>}
                </motion.button>
              </form>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  )
}
