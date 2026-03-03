import { useState } from 'react'
import { motion } from 'framer-motion'
import { Building2, MapPin, Phone, Mail, Globe, Save, CheckCircle } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import { mockProviders } from '../../lib/mockApi'
import { PROVIDER_TYPES } from '../../lib/constants'

export default function ProviderProfile() {
  const { user } = useAuth()
  const myProfile = mockProviders.find((p) => p.userId === user?.uid) || mockProviders[0]

  const [name, setName] = useState(myProfile?.organizationName || '')
  const [nameAr, setNameAr] = useState(myProfile?.organizationNameAr || '')
  const [description, setDescription] = useState(myProfile?.description || '')
  const [city, setCity] = useState(myProfile?.city || '')
  const [phone, setPhone] = useState(myProfile?.phone || '')
  const [email, setEmail] = useState(myProfile?.email || '')
  const [website, setWebsite] = useState(myProfile?.website || '')
  const [providerType, setProviderType] = useState(myProfile?.providerType || 'clinic')
  const [saved, setSaved] = useState(false)

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault()
    setSaved(true)
    setTimeout(() => setSaved(false), 3000)
  }

  const typeLabels: Record<string, string> = {
    school: 'School',
    hospital: 'Hospital',
    clinic: 'Clinic',
    rehabilitation_center: 'Rehabilitation Center',
    individual_therapist: 'Individual Therapist',
    home_care: 'Home Care',
    training_center: 'Training Center',
  }

  return (
    <div className="max-w-2xl">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Provider Profile</h1>
        <p className="text-gray-500 mt-1">This information will appear in the public gallery</p>
      </div>

      <form onSubmit={handleSave} className="space-y-6">
        {/* Basic Info */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
          <h2 className="font-bold text-gray-900 mb-5 flex items-center gap-2">
            <Building2 size={18} className="text-primary-500" />
            Basic Information
          </h2>
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Organization Name (English) <span className="text-red-500">*</span></label>
                <input type="text" value={name} onChange={(e) => setName(e.target.value)} required
                  className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:ring-2 focus:ring-primary-500/30 focus:border-primary-500 outline-none transition-all" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Organization Name (Arabic)</label>
                <input type="text" value={nameAr} onChange={(e) => setNameAr(e.target.value)} dir="rtl"
                  className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:ring-2 focus:ring-primary-500/30 focus:border-primary-500 outline-none transition-all" />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Provider Type <span className="text-red-500">*</span></label>
              <select value={providerType} onChange={(e) => setProviderType(e.target.value as any)}
                className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:ring-2 focus:ring-primary-500/30 focus:border-primary-500 outline-none transition-all bg-white">
                {PROVIDER_TYPES.map((type) => (
                  <option key={type} value={type}>{typeLabels[type]}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Description (English)</label>
              <textarea value={description} onChange={(e) => setDescription(e.target.value)} rows={3}
                className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:ring-2 focus:ring-primary-500/30 focus:border-primary-500 outline-none transition-all resize-none"
                placeholder="Describe your organization, services, and expertise..." />
            </div>
          </div>
        </div>

        {/* Contact & Location */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
          <h2 className="font-bold text-gray-900 mb-5 flex items-center gap-2">
            <MapPin size={18} className="text-primary-500" />
            Contact & Location
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5"><MapPin size={13} className="inline mr-1" />City</label>
              <input type="text" value={city} onChange={(e) => setCity(e.target.value)}
                className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:ring-2 focus:ring-primary-500/30 focus:border-primary-500 outline-none transition-all" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5"><Phone size={13} className="inline mr-1" />Phone</label>
              <input type="tel" value={phone} onChange={(e) => setPhone(e.target.value)}
                className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:ring-2 focus:ring-primary-500/30 focus:border-primary-500 outline-none transition-all" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5"><Mail size={13} className="inline mr-1" />Contact Email</label>
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)}
                className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:ring-2 focus:ring-primary-500/30 focus:border-primary-500 outline-none transition-all" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5"><Globe size={13} className="inline mr-1" />Website</label>
              <input type="url" value={website} onChange={(e) => setWebsite(e.target.value)} placeholder="https://"
                className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:ring-2 focus:ring-primary-500/30 focus:border-primary-500 outline-none transition-all" />
            </div>
          </div>
        </div>

        <motion.button whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.98 }} type="submit"
          className="flex items-center gap-2 bg-gradient-to-r from-primary-500 to-accent-500 text-white font-semibold px-6 py-3 rounded-xl shadow-lg shadow-primary-500/25 text-sm">
          {saved ? <><CheckCircle size={16} /> Saved!</> : <><Save size={16} /> Save Profile</>}
        </motion.button>
      </form>
    </div>
  )
}
