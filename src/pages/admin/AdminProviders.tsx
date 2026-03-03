import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Building2, CheckCircle, XCircle, Clock, Eye, FileText,
  Search, MapPin, Plus, Pencil, X, User, Globe, Phone, Mail,
} from 'lucide-react'
import { mockProviders } from '../../lib/mockApi'
import type { ProviderProfile, ProviderService } from '../../types/provider'
import type { ProviderType, ApprovalStatus } from '../../lib/constants'

// ── Constants ──────────────────────────────────────────────────────────────
type StatusFilter = 'pending' | 'approved' | 'rejected'

const TYPE_LABELS: Record<string, string> = {
  school: 'School', hospital: 'Hospital', clinic: 'Clinic',
  rehabilitation_center: 'Rehab Center', individual_therapist: 'Therapist',
  home_care: 'Home Care', training_center: 'Training Center',
}

const PROVIDER_TYPE_OPTIONS: { value: ProviderType; label: string }[] = [
  { value: 'rehabilitation_center', label: 'Rehabilitation Center' },
  { value: 'clinic',                label: 'Clinic' },
  { value: 'hospital',              label: 'Hospital' },
  { value: 'school',                label: 'School' },
  { value: 'training_center',       label: 'Training Center' },
  { value: 'home_care',             label: 'Home Care' },
  { value: 'individual_therapist',  label: 'Individual Therapist / Doctor' },
]

const SERVICE_OPTIONS: ProviderService[] = [
  { slug: 'autism',   name: 'Autism Therapy',          nameAr: 'علاج التوحد',        description: '', descriptionAr: '' },
  { slug: 'adhd',     name: 'ADHD Support',             nameAr: 'دعم فرط الحركة',    description: '', descriptionAr: '' },
  { slug: 'speech',   name: 'Speech & Language Therapy',nameAr: 'علاج النطق واللغة', description: '', descriptionAr: '' },
  { slug: 'shadow',   name: 'Shadow Teaching',          nameAr: 'التدريس الظلي',     description: '', descriptionAr: '' },
  { slug: 'aba',      name: 'ABA Therapy',              nameAr: 'علاج ABA',           description: '', descriptionAr: '' },
  { slug: 'occ',      name: 'Occupational Therapy',     nameAr: 'العلاج الوظيفي',    description: '', descriptionAr: '' },
  { slug: 'phys',     name: 'Physical Therapy',         nameAr: 'العلاج الطبيعي',    description: '', descriptionAr: '' },
  { slug: 'psych',    name: 'Psychological Support',    nameAr: 'الدعم النفسي',       description: '', descriptionAr: '' },
]

const CITIES = ['Riyadh', 'Jeddah', 'Dammam', 'Mecca', 'Medina', 'Khobar', 'Tabuk', 'Abha', 'Other']

const inputCls = 'w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:ring-2 focus:ring-primary-500/30 focus:border-primary-500 outline-none transition-all bg-white text-gray-900'
const labelCls = 'block text-sm font-medium text-gray-700 mb-1.5'

// ── Sub-components ─────────────────────────────────────────────────────────
function StatusBadge({ status }: { status: StatusFilter }) {
  const map = {
    pending:  { bg: 'bg-amber-100', text: 'text-amber-700',  icon: <Clock size={11} />,        label: 'Pending'  },
    approved: { bg: 'bg-green-100', text: 'text-green-700',  icon: <CheckCircle size={11} />,  label: 'Approved' },
    rejected: { bg: 'bg-red-100',   text: 'text-red-700',    icon: <XCircle size={11} />,      label: 'Rejected' },
  }
  const s = map[status]
  return <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium ${s.bg} ${s.text}`}>{s.icon}{s.label}</span>
}

// ── Empty form state ───────────────────────────────────────────────────────
function emptyForm(): Omit<ProviderProfile, 'id' | 'userId' | 'createdAt' | 'updatedAt'> {
  return {
    organizationName: '',
    organizationNameAr: '',
    providerType: 'rehabilitation_center',
    description: '',
    descriptionAr: '',
    location: '',
    city: '',
    country: 'Saudi Arabia',
    phone: '',
    email: '',
    website: '',
    services: [],
    documents: [],
    photos: [],
    approvalStatus: 'pending',
    isPublished: false,
  }
}

// ── Provider Form Modal ────────────────────────────────────────────────────
interface ProviderFormModalProps {
  initial: ProviderProfile | null
  onClose: () => void
  onSave: (data: ProviderProfile) => void
}

function ProviderFormModal({ initial, onClose, onSave }: ProviderFormModalProps) {
  const isEdit = !!initial
  const isIndividual = (t: ProviderType) => t === 'individual_therapist'

  const [form, setForm] = useState<Omit<ProviderProfile, 'id' | 'userId' | 'createdAt' | 'updatedAt'>>(
    initial
      ? {
          organizationName: initial.organizationName,
          organizationNameAr: initial.organizationNameAr,
          providerType: initial.providerType,
          description: initial.description,
          descriptionAr: initial.descriptionAr,
          location: initial.location,
          city: initial.city,
          country: initial.country,
          phone: initial.phone,
          email: initial.email,
          website: initial.website || '',
          services: initial.services,
          documents: initial.documents,
          photos: initial.photos,
          approvalStatus: initial.approvalStatus,
          isPublished: initial.isPublished,
        }
      : emptyForm()
  )

  const set = (field: string, value: unknown) => setForm((f) => ({ ...f, [field]: value }))

  const toggleService = (svc: ProviderService) => {
    const exists = form.services.some((s) => s.slug === svc.slug)
    set('services', exists ? form.services.filter((s) => s.slug !== svc.slug) : [...form.services, svc])
  }

  const handleSave = () => {
    if (!form.organizationName || !form.city || !form.phone || !form.email) return
    const now = new Date().toISOString()
    onSave({
      ...form,
      id: initial?.id || `prov_${Date.now()}`,
      userId: initial?.userId || `admin_created_${Date.now()}`,
      createdAt: initial?.createdAt || now,
      updatedAt: now,
      isPublished: form.approvalStatus === 'approved',
    })
  }

  const ind = isIndividual(form.providerType)

  return (
    <>
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/50 z-40" onClick={onClose} />
      <motion.div initial={{ opacity: 0, x: 60 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 60 }}
        transition={{ type: 'spring', damping: 28, stiffness: 250 }}
        className="fixed right-0 top-0 bottom-0 w-full max-w-lg bg-white shadow-2xl z-50 flex flex-col">

        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-gray-100">
          <div>
            <h2 className="font-bold text-gray-900 text-lg">
              {isEdit ? 'Edit Provider' : 'Add New Provider'}
            </h2>
            <p className="text-xs text-gray-400 mt-0.5">
              {isEdit ? `Editing: ${initial!.organizationName}` : 'Create a facility or individual therapist'}
            </p>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-xl transition-colors text-gray-500"><X size={18} /></button>
        </div>

        {/* Body — scrollable */}
        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-5">

          {/* Type selector */}
          <div>
            <label className={labelCls}>Provider Type <span className="text-red-500">*</span></label>
            <select value={form.providerType} onChange={(e) => set('providerType', e.target.value as ProviderType)} className={inputCls}>
              {PROVIDER_TYPE_OPTIONS.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
            </select>
          </div>

          {/* Mode badge */}
          <div className={`flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-medium ${ind ? 'bg-amber-50 text-amber-700 border border-amber-200' : 'bg-primary-50 text-primary-700 border border-primary-200'}`}>
            {ind ? <User size={13} /> : <Building2 size={13} />}
            {ind ? 'Individual mode — fields labeled for a person' : 'Facility mode — fields labeled for an organization'}
          </div>

          {/* Name EN / AR */}
          <div className="grid grid-cols-1 gap-4">
            <div>
              <label className={labelCls}>{ind ? 'Full Name (English)' : 'Organization Name (English)'} <span className="text-red-500">*</span></label>
              <input type="text" value={form.organizationName} onChange={(e) => set('organizationName', e.target.value)} className={inputCls}
                placeholder={ind ? 'Dr. Sara Al-Mutairi' : 'Riyadh Kids Center'} />
            </div>
            <div>
              <label className={labelCls}>{ind ? 'Full Name (Arabic)' : 'Organization Name (Arabic)'}</label>
              <input type="text" dir="rtl" value={form.organizationNameAr} onChange={(e) => set('organizationNameAr', e.target.value)} className={inputCls}
                placeholder={ind ? 'د. سارة المطيري' : 'مركز رياض الأطفال'} />
            </div>
          </div>

          {/* Description */}
          <div>
            <label className={labelCls}>Description (English)</label>
            <textarea value={form.description} onChange={(e) => set('description', e.target.value)} rows={3}
              className={`${inputCls} resize-none`}
              placeholder={ind ? 'Brief professional bio...' : 'Center specialization and services offered...'} />
          </div>
          <div>
            <label className={labelCls}>Description (Arabic)</label>
            <textarea value={form.descriptionAr} onChange={(e) => set('descriptionAr', e.target.value)} rows={2}
              dir="rtl" className={`${inputCls} resize-none`} />
          </div>

          {/* Location */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className={labelCls}>City <span className="text-red-500">*</span></label>
              <select value={form.city} onChange={(e) => set('city', e.target.value)} className={inputCls}>
                <option value="">Select city</option>
                {CITIES.map((c) => <option key={c}>{c}</option>)}
              </select>
            </div>
            <div>
              <label className={labelCls}>Country</label>
              <input type="text" value={form.country} onChange={(e) => set('country', e.target.value)} className={inputCls} />
            </div>
            <div className="col-span-2">
              <label className={labelCls}>District / Address</label>
              <input type="text" value={form.location} onChange={(e) => set('location', e.target.value)} className={inputCls}
                placeholder="e.g. Al-Olaya District" />
            </div>
          </div>

          {/* Contact */}
          <div className="grid grid-cols-1 gap-4">
            <div className="relative">
              <label className={labelCls}>Phone <span className="text-red-500">*</span></label>
              <Phone size={14} className="absolute left-3.5 top-[2.35rem] text-gray-400" />
              <input type="tel" value={form.phone} onChange={(e) => set('phone', e.target.value)} className={`${inputCls} pl-9`}
                placeholder="+966 5X XXX XXXX" />
            </div>
            <div className="relative">
              <label className={labelCls}>Email <span className="text-red-500">*</span></label>
              <Mail size={14} className="absolute left-3.5 top-[2.35rem] text-gray-400" />
              <input type="email" value={form.email} onChange={(e) => set('email', e.target.value)} className={`${inputCls} pl-9`}
                placeholder="contact@example.com" />
            </div>
            {!ind && (
              <div className="relative">
                <label className={labelCls}>Website</label>
                <Globe size={14} className="absolute left-3.5 top-[2.35rem] text-gray-400" />
                <input type="url" value={form.website} onChange={(e) => set('website', e.target.value)} className={`${inputCls} pl-9`}
                  placeholder="https://example.com" />
              </div>
            )}
          </div>

          {/* Services */}
          <div>
            <label className={labelCls}>Services Offered</label>
            <div className="grid grid-cols-2 gap-2 mt-1">
              {SERVICE_OPTIONS.map((svc) => {
                const active = form.services.some((s) => s.slug === svc.slug)
                return (
                  <button key={svc.slug} type="button" onClick={() => toggleService(svc)}
                    className={`flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-medium border transition-all text-left ${
                      active ? 'bg-primary-50 border-primary-300 text-primary-700' : 'bg-gray-50 border-gray-200 text-gray-600 hover:border-gray-300'
                    }`}>
                    <div className={`w-4 h-4 rounded-full border-2 flex-shrink-0 flex items-center justify-center ${active ? 'bg-primary-500 border-primary-500' : 'border-gray-300'}`}>
                      {active && <CheckCircle size={10} className="text-white" />}
                    </div>
                    {svc.name}
                  </button>
                )
              })}
            </div>
          </div>

          {/* Approval status */}
          <div>
            <label className={labelCls}>Approval Status</label>
            <div className="flex gap-2">
              {(['pending', 'approved', 'rejected'] as ApprovalStatus[]).map((s) => (
                <button key={s} type="button" onClick={() => set('approvalStatus', s)}
                  className={`flex-1 py-2 rounded-xl text-xs font-semibold capitalize border transition-all ${
                    form.approvalStatus === s
                      ? s === 'approved' ? 'bg-green-500 text-white border-green-500'
                        : s === 'rejected' ? 'bg-red-500 text-white border-red-500'
                        : 'bg-amber-500 text-white border-amber-500'
                      : 'bg-gray-50 text-gray-500 border-gray-200 hover:bg-gray-100'
                  }`}>
                  {s}
                </button>
              ))}
            </div>
            {form.approvalStatus === 'approved' && (
              <p className="text-xs text-green-600 mt-1.5 flex items-center gap-1"><CheckCircle size={11} /> Provider will be published to the public gallery</p>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-gray-100 flex gap-3">
          <button onClick={onClose}
            className="flex-1 py-2.5 rounded-xl border border-gray-200 text-gray-600 text-sm font-medium hover:bg-gray-50 transition-all">
            Cancel
          </button>
          <motion.button whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.98 }}
            onClick={handleSave}
            disabled={!form.organizationName || !form.city || !form.phone || !form.email}
            className="flex-1 py-2.5 rounded-xl bg-gradient-to-r from-primary-500 to-accent-500 text-white text-sm font-semibold shadow-lg shadow-primary-500/25 disabled:opacity-40 disabled:cursor-not-allowed transition-all">
            {isEdit ? 'Save Changes' : 'Create Provider'}
          </motion.button>
        </div>
      </motion.div>
    </>
  )
}

// ── Review Modal ───────────────────────────────────────────────────────────
interface ReviewModalProps {
  provider: ProviderProfile
  onClose: () => void
  onApprove: (id: string) => void
  onReject: (id: string, reason: string) => void
}

function ReviewModal({ provider, onClose, onApprove, onReject }: ReviewModalProps) {
  const [rejectReason, setRejectReason] = useState('')
  return (
    <>
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/50 z-40" onClick={onClose} />
      <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 40 }}
        className="fixed inset-x-4 bottom-0 md:inset-x-auto md:left-1/2 md:-translate-x-1/2 md:bottom-auto md:top-1/2 md:-translate-y-1/2 md:w-full md:max-w-xl bg-white rounded-t-2xl md:rounded-2xl shadow-2xl z-50 p-6 max-h-[85vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-5">
          <h3 className="font-bold text-gray-900 text-lg">Provider Review</h3>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-xl transition-colors text-gray-500"><X size={16} /></button>
        </div>
        <div className="space-y-3 mb-6">
          <div className="grid grid-cols-2 gap-3">
            {[
              { label: 'Organization',  value: provider.organizationName },
              { label: 'Type',          value: TYPE_LABELS[provider.providerType] || provider.providerType },
              { label: 'Location',      value: `${provider.city}, ${provider.country}` },
              { label: 'Phone',         value: provider.phone },
              { label: 'Email',         value: provider.email },
              ...(provider.website ? [{ label: 'Website', value: provider.website }] : []),
            ].map((item) => (
              <div key={item.label} className="bg-gray-50 rounded-xl p-3">
                <p className="text-xs text-gray-500 mb-1">{item.label}</p>
                <p className="font-semibold text-sm text-gray-900 break-all">{item.value}</p>
              </div>
            ))}
          </div>
          {provider.services.length > 0 && (
            <div className="bg-gray-50 rounded-xl p-3">
              <p className="text-xs text-gray-500 mb-2">Services ({provider.services.length})</p>
              <div className="flex flex-wrap gap-1.5">
                {provider.services.map((s) => (
                  <span key={s.slug} className="px-2.5 py-1 bg-primary-100 text-primary-700 rounded-full text-xs font-medium">{s.name}</span>
                ))}
              </div>
            </div>
          )}
          <div className="bg-gray-50 rounded-xl p-3">
            <p className="text-xs text-gray-500 mb-2">Documents ({provider.documents.length})</p>
            {provider.documents.length === 0
              ? <p className="text-xs text-red-500">No documents uploaded</p>
              : provider.documents.map((d) => (
                  <div key={d.id} className="flex items-center gap-2 text-sm text-gray-700 py-0.5">
                    <FileText size={13} className="text-red-400 flex-shrink-0" />{d.name}
                  </div>
                ))
            }
          </div>
        </div>
        {provider.approvalStatus === 'pending' && (
          <>
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Rejection reason (optional)</label>
              <textarea value={rejectReason} onChange={(e) => setRejectReason(e.target.value)} rows={2}
                className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:ring-2 focus:ring-red-400/30 outline-none transition-all resize-none" />
            </div>
            <div className="flex gap-3">
              <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} onClick={() => onApprove(provider.id)}
                className="flex-1 flex items-center justify-center gap-2 bg-green-500 text-white font-semibold py-2.5 rounded-xl text-sm hover:bg-green-600 transition-colors">
                <CheckCircle size={16} /> Approve & Publish
              </motion.button>
              <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} onClick={() => onReject(provider.id, rejectReason)}
                className="flex-1 flex items-center justify-center gap-2 bg-red-500 text-white font-semibold py-2.5 rounded-xl text-sm hover:bg-red-600 transition-colors">
                <XCircle size={16} /> Reject
              </motion.button>
            </div>
          </>
        )}
      </motion.div>
    </>
  )
}

// ── Main Page ──────────────────────────────────────────────────────────────
export default function AdminProviders() {
  const { t } = useTranslation('admin')
  const [providers, setProviders] = useState<ProviderProfile[]>(mockProviders)
  const [reviewTarget, setReviewTarget] = useState<ProviderProfile | null>(null)
  const [formTarget, setFormTarget] = useState<ProviderProfile | null | 'new'>( null)
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState<StatusFilter | 'all'>('all')

  const filtered = providers.filter((p) => {
    const matchSearch =
      p.organizationName.toLowerCase().includes(search.toLowerCase()) ||
      p.city.toLowerCase().includes(search.toLowerCase()) ||
      p.email.toLowerCase().includes(search.toLowerCase())
    const matchFilter = filter === 'all' || p.approvalStatus === filter
    return matchSearch && matchFilter
  })

  const approve = (id: string) => {
    setProviders((prev) => prev.map((p) => p.id === id
      ? { ...p, approvalStatus: 'approved', isPublished: true, updatedAt: new Date().toISOString() } : p))
    setReviewTarget(null)
  }

  const reject = (id: string, reason: string) => {
    setProviders((prev) => prev.map((p) => p.id === id
      ? { ...p, approvalStatus: 'rejected', updatedAt: new Date().toISOString(), description: reason ? `[Rejected: ${reason}] ${p.description}` : p.description } : p))
    setReviewTarget(null)
  }

  const saveProvider = (data: ProviderProfile) => {
    setProviders((prev) => {
      const exists = prev.some((p) => p.id === data.id)
      return exists ? prev.map((p) => p.id === data.id ? data : p) : [data, ...prev]
    })
    setFormTarget(null)
  }

  const counts = {
    all: providers.length,
    pending: providers.filter((p) => p.approvalStatus === 'pending').length,
    approved: providers.filter((p) => p.approvalStatus === 'approved').length,
    rejected: providers.filter((p) => p.approvalStatus === 'rejected').length,
  }

  return (
    <div>
      {/* Page header */}
      <div className="flex items-start justify-between mb-6 gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
            <Building2 size={22} className="text-primary-500" />
            {t('providers.title')}
          </h1>
          <p className="text-gray-500 mt-1 text-sm">{t('providers.subtitle')}</p>
        </div>
        <motion.button
          whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
          onClick={() => setFormTarget('new')}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-primary-500 to-accent-500 text-white text-sm font-semibold shadow-lg shadow-primary-500/25 flex-shrink-0">
          <Plus size={16} /> Add Provider
        </motion.button>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3 mb-5">
        <div className="relative flex-grow">
          <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
          <input type="text" value={search} onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name, city or email..."
            className="w-full border border-gray-200 rounded-xl pl-10 pr-4 py-2.5 text-sm focus:ring-2 focus:ring-primary-500/30 focus:border-primary-500 outline-none transition-all" />
        </div>
        <div className="flex gap-2">
          {(['all', 'pending', 'approved', 'rejected'] as const).map((f) => (
            <button key={f} onClick={() => setFilter(f)}
              className={`px-3 py-2 rounded-xl text-xs font-semibold transition-all capitalize ${filter === f ? 'bg-primary-500 text-white shadow-sm' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}>
              {f} <span className="opacity-60">({counts[f]})</span>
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
                <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase">{t('providers.columns.name')}</th>
                <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase hidden md:table-cell">{t('providers.columns.type')}</th>
                <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase hidden sm:table-cell">{t('providers.columns.city')}</th>
                <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase">{t('providers.columns.status')}</th>
                <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase">{t('providers.columns.actions')}</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr><td colSpan={5} className="text-center py-12 text-gray-400 text-sm">No providers found</td></tr>
              ) : (
                filtered.map((provider) => (
                  <tr key={provider.id} className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
                    <td className="px-5 py-4">
                      <p className="font-semibold text-gray-900">{provider.organizationName}</p>
                      <p className="text-xs text-gray-400">{provider.email}</p>
                    </td>
                    <td className="px-5 py-4 hidden md:table-cell">
                      <span className="px-2.5 py-1 bg-primary-50 text-primary-700 rounded-full text-xs font-medium">
                        {TYPE_LABELS[provider.providerType] || provider.providerType}
                      </span>
                    </td>
                    <td className="px-5 py-4 hidden sm:table-cell">
                      <div className="flex items-center gap-1 text-gray-600">
                        <MapPin size={13} className="text-gray-400" />{provider.city}
                      </div>
                    </td>
                    <td className="px-5 py-4"><StatusBadge status={provider.approvalStatus} /></td>
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-2">
                        <button onClick={() => setReviewTarget(provider)}
                          className="flex items-center gap-1.5 px-3 py-1.5 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg text-xs font-medium transition-colors">
                          <Eye size={13} /> {t('common.review')}
                        </button>
                        <button onClick={() => setFormTarget(provider)}
                          className="flex items-center gap-1.5 px-3 py-1.5 bg-blue-50 hover:bg-blue-100 text-blue-700 rounded-lg text-xs font-medium transition-colors">
                          <Pencil size={13} /> Edit
                        </button>
                        {provider.approvalStatus === 'pending' && (
                          <>
                            <button onClick={() => approve(provider.id)}
                              className="p-1.5 bg-green-100 hover:bg-green-200 text-green-700 rounded-lg transition-colors" title="Approve">
                              <CheckCircle size={14} />
                            </button>
                            <button onClick={() => setReviewTarget(provider)}
                              className="p-1.5 bg-red-100 hover:bg-red-200 text-red-600 rounded-lg transition-colors" title="Reject">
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

      {/* Modals */}
      <AnimatePresence>
        {reviewTarget && (
          <ReviewModal
            key="review"
            provider={reviewTarget}
            onClose={() => setReviewTarget(null)}
            onApprove={approve}
            onReject={reject}
          />
        )}
        {formTarget !== null && (
          <ProviderFormModal
            key="form"
            initial={formTarget === 'new' ? null : formTarget}
            onClose={() => setFormTarget(null)}
            onSave={saveProvider}
          />
        )}
      </AnimatePresence>
    </div>
  )
}
