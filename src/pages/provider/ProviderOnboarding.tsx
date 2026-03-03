import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Building2, Upload, Briefcase, FileCheck, ChevronRight, ChevronLeft, CheckCircle } from 'lucide-react'
import DocumentUploader from '../../components/ui/DocumentUploader'
import { PROVIDER_TYPES } from '../../lib/constants'
import type { UploadedDocument } from '../../types/patient'

const STEPS = [
  { id: 1, icon: Building2, label: 'Organization Info' },
  { id: 2, icon: Briefcase, label: 'Services' },
  { id: 3, icon: Upload, label: 'Credentials' },
  { id: 4, icon: FileCheck, label: 'Review & Submit' },
]

const SERVICE_PRESETS = [
  'Speech Therapy', 'Autism Rehabilitation', 'ADHD Program',
  'Shadow Teaching', 'Occupational Therapy', 'Psychological Assessment',
]

const TYPE_LABELS: Record<string, string> = {
  school: 'School', hospital: 'Hospital', clinic: 'Clinic',
  rehabilitation_center: 'Rehabilitation Center', individual_therapist: 'Individual Therapist',
  home_care: 'Home Care', training_center: 'Training Center',
}

export default function ProviderOnboarding() {
  const { locale } = useParams<{ locale: string }>()
  const navigate = useNavigate()

  const [step, setStep] = useState(1)
  const [submitted, setSubmitted] = useState(false)

  const [orgName, setOrgName] = useState('')
  const [orgNameAr, setOrgNameAr] = useState('')
  const [providerType, setProviderType] = useState('clinic')
  const [description, setDescription] = useState('')
  const [city, setCity] = useState('')
  const [phone, setPhone] = useState('')
  const [email, setEmail] = useState('')

  const [selectedServices, setSelectedServices] = useState<string[]>([])
  const [credentials, setCredentials] = useState<UploadedDocument[]>([])
  const [consent, setConsent] = useState(false)

  const toggleService = (s: string) =>
    setSelectedServices((prev) => prev.includes(s) ? prev.filter((x) => x !== s) : [...prev, s])

  const canAdvance = () => {
    if (step === 1) return orgName && providerType && city && phone && email
    if (step === 2) return selectedServices.length > 0
    if (step === 3) return credentials.length > 0
    if (step === 4) return consent
    return true
  }

  if (submitted) {
    return (
      <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="max-w-xl mx-auto text-center py-16">
        <div className="w-24 h-24 bg-gradient-to-br from-green-400 to-accent-500 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg shadow-green-500/30">
          <CheckCircle className="w-12 h-12 text-white" />
        </div>
        <h2 className="text-2xl font-bold text-gray-900 mb-3">Registration Submitted!</h2>
        <p className="text-gray-500 mb-8">Your provider profile is now under admin review. You'll be notified once approved and your profile goes live in the gallery.</p>
        <button onClick={() => navigate(`/${locale}/provider/dashboard`)}
          className="bg-gradient-to-r from-accent-500 to-primary-500 text-white font-semibold px-8 py-3 rounded-xl shadow-lg hover:shadow-xl transition-all">
          Back to Dashboard
        </button>
      </motion.div>
    )
  }

  return (
    <div className="max-w-2xl mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Provider Onboarding</h1>
        <p className="text-gray-500 mt-1">Complete your profile to appear in the CL4C provider gallery</p>
      </div>

      {/* Step progress */}
      <div className="flex items-center gap-2 mb-8">
        {STEPS.map((s, i) => {
          const Icon = s.icon
          const isActive = step === s.id
          const isDone = step > s.id
          return (
            <div key={s.id} className="flex items-center gap-2 flex-1">
              <div className={`flex items-center gap-2 flex-1`}>
                <div className={`w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 transition-all ${isDone ? 'bg-green-500 text-white' : isActive ? 'bg-accent-500 text-white shadow-lg shadow-accent-500/30' : 'bg-gray-100 text-gray-400'}`}>
                  {isDone ? <CheckCircle size={16} /> : <Icon size={16} />}
                </div>
                <span className={`text-xs font-medium hidden sm:block ${isActive ? 'text-accent-600' : isDone ? 'text-green-600' : 'text-gray-400'}`}>{s.label}</span>
              </div>
              {i < STEPS.length - 1 && <div className={`flex-grow h-0.5 mx-1 ${step > s.id ? 'bg-green-400' : 'bg-gray-200'}`} />}
            </div>
          )
        })}
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 md:p-8">
        <AnimatePresence mode="wait">

          {/* Step 1: Org Info */}
          {step === 1 && (
            <motion.div key="s1" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-4">
              <h2 className="text-lg font-bold text-gray-900 flex items-center gap-2"><Building2 size={20} className="text-accent-500" />Organization Information</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Name (English) <span className="text-red-500">*</span></label>
                  <input type="text" value={orgName} onChange={(e) => setOrgName(e.target.value)} required
                    className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:ring-2 focus:ring-accent-500/30 focus:border-accent-500 outline-none transition-all" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Name (Arabic)</label>
                  <input type="text" value={orgNameAr} onChange={(e) => setOrgNameAr(e.target.value)} dir="rtl"
                    className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:ring-2 focus:ring-accent-500/30 focus:border-accent-500 outline-none transition-all" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Provider Type <span className="text-red-500">*</span></label>
                <select value={providerType} onChange={(e) => setProviderType(e.target.value)}
                  className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:ring-2 focus:ring-accent-500/30 focus:border-accent-500 outline-none transition-all bg-white">
                  {PROVIDER_TYPES.map((t) => <option key={t} value={t}>{TYPE_LABELS[t]}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Description</label>
                <textarea value={description} onChange={(e) => setDescription(e.target.value)} rows={3}
                  className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:ring-2 focus:ring-accent-500/30 focus:border-accent-500 outline-none transition-all resize-none"
                  placeholder="Describe your organization and what makes you unique..." />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">City <span className="text-red-500">*</span></label>
                  <input type="text" value={city} onChange={(e) => setCity(e.target.value)}
                    className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:ring-2 focus:ring-accent-500/30 focus:border-accent-500 outline-none transition-all" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Phone <span className="text-red-500">*</span></label>
                  <input type="tel" value={phone} onChange={(e) => setPhone(e.target.value)}
                    className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:ring-2 focus:ring-accent-500/30 focus:border-accent-500 outline-none transition-all" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Email <span className="text-red-500">*</span></label>
                  <input type="email" value={email} onChange={(e) => setEmail(e.target.value)}
                    className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:ring-2 focus:ring-accent-500/30 focus:border-accent-500 outline-none transition-all" />
                </div>
              </div>
            </motion.div>
          )}

          {/* Step 2: Services */}
          {step === 2 && (
            <motion.div key="s2" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
              <h2 className="text-lg font-bold text-gray-900 flex items-center gap-2 mb-2"><Briefcase size={20} className="text-accent-500" />Services Offered</h2>
              <p className="text-sm text-gray-500 mb-5">Select at least one service that your organization provides. <span className="text-red-500">*</span></p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {SERVICE_PRESETS.map((s) => {
                  const isSelected = selectedServices.includes(s)
                  return (
                    <button key={s} onClick={() => toggleService(s)}
                      className={`text-left p-4 rounded-xl border-2 transition-all ${isSelected ? 'border-accent-400 bg-accent-50' : 'border-gray-200 hover:border-accent-300 hover:bg-accent-50/40'}`}>
                      <div className="flex items-center justify-between">
                        <span className="font-medium text-sm text-gray-900">{s}</span>
                        <div className={`w-5 h-5 rounded-md border-2 flex items-center justify-center transition-all ${isSelected ? 'bg-accent-500 border-accent-500' : 'border-gray-300'}`}>
                          {isSelected && <CheckCircle size={12} className="text-white" />}
                        </div>
                      </div>
                    </button>
                  )
                })}
              </div>
              {selectedServices.length === 0 && (
                <p className="text-xs text-amber-600 mt-3 flex items-center gap-1">Select at least one service to continue</p>
              )}
            </motion.div>
          )}

          {/* Step 3: Credentials */}
          {step === 3 && (
            <motion.div key="s3" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
              <h2 className="text-lg font-bold text-gray-900 flex items-center gap-2 mb-2"><Upload size={20} className="text-accent-500" />Upload Credentials</h2>
              <p className="text-sm text-gray-500 mb-5">Upload official licenses or certifications to verify your organization. Required for approval.</p>
              <DocumentUploader
                value={credentials}
                onChange={setCredentials}
                label="Official Credentials & Licenses"
                hint="Ministry license, professional certifications, facility approvals"
                required
              />
            </motion.div>
          )}

          {/* Step 4: Review */}
          {step === 4 && (
            <motion.div key="s4" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-4">
              <h2 className="text-lg font-bold text-gray-900 flex items-center gap-2"><FileCheck size={20} className="text-accent-500" />Review & Submit</h2>
              <div className="bg-gray-50 rounded-xl p-4 space-y-1">
                <p className="text-xs font-semibold text-gray-500 uppercase mb-2">Organization</p>
                <p className="text-sm text-gray-800"><strong>{orgName}</strong> — {TYPE_LABELS[providerType]}</p>
                <p className="text-sm text-gray-600">{city} · {phone} · {email}</p>
              </div>
              <div className="bg-gray-50 rounded-xl p-4">
                <p className="text-xs font-semibold text-gray-500 uppercase mb-2">Services ({selectedServices.length})</p>
                <div className="flex flex-wrap gap-2">
                  {selectedServices.map((s) => <span key={s} className="px-2.5 py-1 bg-accent-100 text-accent-700 rounded-full text-xs font-medium">{s}</span>)}
                </div>
              </div>
              <div className="bg-gray-50 rounded-xl p-4">
                <p className="text-xs font-semibold text-gray-500 uppercase mb-2">Documents ({credentials.length})</p>
                {credentials.map((d) => <p key={d.id} className="text-sm text-gray-700">• {d.name}</p>)}
              </div>
              <label className="flex items-start gap-3 cursor-pointer p-4 bg-accent-50 border border-accent-200 rounded-xl">
                <div className={`w-5 h-5 rounded-md border-2 flex-shrink-0 flex items-center justify-center mt-0.5 transition-all ${consent ? 'bg-accent-500 border-accent-500' : 'border-accent-300'}`}
                  onClick={() => setConsent(!consent)}>
                  {consent && <CheckCircle size={12} className="text-white" />}
                </div>
                <span className="text-sm text-gray-700">
                  I confirm that all information and documents are accurate and authentic. I agree to CI4C's terms and conditions for listed providers.
                </span>
              </label>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Navigation */}
        <div className="flex items-center justify-between mt-8 pt-6 border-t border-gray-100">
          <button onClick={() => setStep((s) => Math.max(1, s - 1))} disabled={step === 1}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl border border-gray-200 text-gray-600 text-sm font-medium hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed transition-all">
            <ChevronLeft size={16} /> Back
          </button>
          {step < 4 ? (
            <motion.button whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.98 }}
              onClick={() => setStep((s) => s + 1)} disabled={!canAdvance()}
              className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-gradient-to-r from-accent-500 to-primary-500 text-white text-sm font-semibold shadow-lg disabled:opacity-40 disabled:cursor-not-allowed transition-all">
              Next <ChevronRight size={16} />
            </motion.button>
          ) : (
            <motion.button whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.98 }}
              onClick={() => setSubmitted(true)} disabled={!canAdvance()}
              className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-gradient-to-r from-green-500 to-accent-500 text-white text-sm font-semibold shadow-lg disabled:opacity-40 disabled:cursor-not-allowed transition-all">
              Submit Registration <CheckCircle size={16} />
            </motion.button>
          )}
        </div>
      </div>
    </div>
  )
}
