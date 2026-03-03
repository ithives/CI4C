import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { motion, AnimatePresence } from 'framer-motion'
import { Users, CheckCircle, XCircle, Clock, Eye, FileText, Search } from 'lucide-react'
import { mockPatients } from '../../lib/mockApi'
import type { PatientRecord } from '../../types/patient'

type Status = 'pending' | 'approved' | 'rejected'

function StatusBadge({ status }: { status: Status }) {
  const map = {
    pending: { bg: 'bg-amber-100', text: 'text-amber-700', icon: <Clock size={11} />, label: 'Pending' },
    approved: { bg: 'bg-green-100', text: 'text-green-700', icon: <CheckCircle size={11} />, label: 'Approved' },
    rejected: { bg: 'bg-red-100', text: 'text-red-700', icon: <XCircle size={11} />, label: 'Rejected' },
  }
  const s = map[status]
  return <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium ${s.bg} ${s.text}`}>{s.icon}{s.label}</span>
}

export default function AdminPatients() {
  const { t } = useTranslation('admin')
  const [patients, setPatients] = useState<PatientRecord[]>(mockPatients)
  const [selected, setSelected] = useState<PatientRecord | null>(null)
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState<Status | 'all'>('all')
  const [rejectReason, setRejectReason] = useState('')

  const filtered = patients.filter((p) => {
    const matchSearch =
      p.intakeData.child.fullName.toLowerCase().includes(search.toLowerCase()) ||
      p.intakeData.guardian.name.toLowerCase().includes(search.toLowerCase())
    const matchFilter = filter === 'all' || p.approvalStatus === filter
    return matchSearch && matchFilter
  })

  const approve = (id: string) => {
    setPatients((prev) => prev.map((p) => p.id === id ? { ...p, approvalStatus: 'approved', reviewedAt: new Date().toISOString() } : p))
    setSelected(null)
  }

  const reject = (id: string) => {
    setPatients((prev) => prev.map((p) => p.id === id ? { ...p, approvalStatus: 'rejected', reviewedAt: new Date().toISOString(), adminNotes: rejectReason } : p))
    setSelected(null)
    setRejectReason('')
  }

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
          <Users size={22} className="text-amber-500" />
          {t('patients.title')}
        </h1>
        <p className="text-gray-500 mt-1 text-sm">{t('patients.subtitle')}</p>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3 mb-5">
        <div className="relative flex-grow">
          <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
          <input type="text" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search by name..."
            className="w-full border border-gray-200 rounded-xl pl-10 pr-4 py-2.5 text-sm focus:ring-2 focus:ring-amber-500/30 focus:border-amber-500 outline-none transition-all" />
        </div>
        <div className="flex gap-2">
          {(['all', 'pending', 'approved', 'rejected'] as const).map((f) => (
            <button key={f} onClick={() => setFilter(f)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all capitalize ${filter === f ? 'bg-amber-500 text-white shadow-sm' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}>
              {f}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-100">
                <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase">{t('patients.columns.childName')}</th>
                <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase hidden md:table-cell">{t('patients.columns.guardianName')}</th>
                <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase hidden sm:table-cell">{t('patients.columns.documents')}</th>
                <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase">{t('patients.columns.status')}</th>
                <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase">{t('patients.columns.actions')}</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr><td colSpan={5} className="text-center py-12 text-gray-400 text-sm">No patients found</td></tr>
              ) : (
                filtered.map((patient) => (
                  <tr key={patient.id} className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
                    <td className="px-5 py-4">
                      <p className="font-semibold text-gray-900">{patient.intakeData.child.fullName}</p>
                      <p className="text-xs text-gray-400">{new Date(patient.submittedAt).toLocaleDateString()}</p>
                    </td>
                    <td className="px-5 py-4 hidden md:table-cell text-gray-600">{patient.intakeData.guardian.name}</td>
                    <td className="px-5 py-4 hidden sm:table-cell">
                      <div className="flex items-center gap-1.5">
                        <FileText size={14} className="text-gray-400" />
                        <span className="text-gray-600">{patient.intakeData.documents.length}</span>
                      </div>
                    </td>
                    <td className="px-5 py-4"><StatusBadge status={patient.approvalStatus} /></td>
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-2">
                        <button onClick={() => setSelected(patient)}
                          className="flex items-center gap-1.5 px-3 py-1.5 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg text-xs font-medium transition-colors">
                          <Eye size={13} /> {t('common.review')}
                        </button>
                        {patient.approvalStatus === 'pending' && (
                          <>
                            <button onClick={() => approve(patient.id)}
                              className="p-1.5 bg-green-100 hover:bg-green-200 text-green-700 rounded-lg transition-colors">
                              <CheckCircle size={14} />
                            </button>
                            <button onClick={() => setSelected(patient)}
                              className="p-1.5 bg-red-100 hover:bg-red-200 text-red-600 rounded-lg transition-colors">
                              <XCircle size={14} />
                            </button>
                          </>
                        )}
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Detail modal */}
      <AnimatePresence>
        {selected && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 z-40" onClick={() => setSelected(null)} />
            <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 40 }}
              className="fixed inset-x-4 bottom-0 md:inset-x-auto md:left-1/2 md:-translate-x-1/2 md:bottom-auto md:top-1/2 md:-translate-y-1/2 md:w-full md:max-w-xl bg-white rounded-t-2xl md:rounded-2xl shadow-2xl z-50 p-6 max-h-[85vh] overflow-y-auto">
              <div className="flex items-center justify-between mb-5">
                <h3 className="font-bold text-gray-900 text-lg">Patient Review</h3>
                <button onClick={() => setSelected(null)} className="p-2 hover:bg-gray-100 rounded-xl transition-colors text-gray-500">✕</button>
              </div>

              <div className="space-y-4 mb-6">
                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-gray-50 rounded-xl p-3">
                    <p className="text-xs text-gray-500 mb-1">Child Name</p>
                    <p className="font-semibold text-sm text-gray-900">{selected.intakeData.child.fullName}</p>
                  </div>
                  <div className="bg-gray-50 rounded-xl p-3">
                    <p className="text-xs text-gray-500 mb-1">Date of Birth</p>
                    <p className="font-semibold text-sm text-gray-900">{selected.intakeData.child.dateOfBirth}</p>
                  </div>
                  <div className="bg-gray-50 rounded-xl p-3">
                    <p className="text-xs text-gray-500 mb-1">Guardian</p>
                    <p className="font-semibold text-sm text-gray-900">{selected.intakeData.guardian.name}</p>
                  </div>
                  <div className="bg-gray-50 rounded-xl p-3">
                    <p className="text-xs text-gray-500 mb-1">Contact</p>
                    <p className="font-semibold text-sm text-gray-900">{selected.intakeData.guardian.phone}</p>
                  </div>
                </div>
                <div className="bg-gray-50 rounded-xl p-3">
                  <p className="text-xs text-gray-500 mb-1">Case Summary</p>
                  <p className="text-sm text-gray-700">{selected.intakeData.caseSummary.title}</p>
                </div>
                <div className="bg-gray-50 rounded-xl p-3">
                  <p className="text-xs text-gray-500 mb-2">Documents ({selected.intakeData.documents.length})</p>
                  {selected.intakeData.documents.map((d) => (
                    <div key={d.id} className="flex items-center gap-2 text-sm text-gray-700">
                      <FileText size={13} className="text-red-400" /> {d.name}
                    </div>
                  ))}
                </div>
              </div>

              {selected.approvalStatus === 'pending' && (
                <>
                  <div className="mb-4">
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Rejection reason (optional)</label>
                    <textarea value={rejectReason} onChange={(e) => setRejectReason(e.target.value)} rows={2}
                      className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:ring-2 focus:ring-red-400/30 outline-none transition-all resize-none"
                      placeholder="Provide a reason if rejecting..." />
                  </div>
                  <div className="flex gap-3">
                    <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
                      onClick={() => approve(selected.id)}
                      className="flex-1 flex items-center justify-center gap-2 bg-green-500 text-white font-semibold py-2.5 rounded-xl text-sm hover:bg-green-600 transition-colors shadow-sm">
                      <CheckCircle size={16} /> Approve
                    </motion.button>
                    <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
                      onClick={() => reject(selected.id)}
                      className="flex-1 flex items-center justify-center gap-2 bg-red-500 text-white font-semibold py-2.5 rounded-xl text-sm hover:bg-red-600 transition-colors shadow-sm">
                      <XCircle size={16} /> Reject
                    </motion.button>
                  </div>
                </>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  )
}
