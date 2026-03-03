import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Briefcase, Plus, X, Save, CheckCircle } from 'lucide-react'

interface Service {
  id: string
  name: string
  nameAr: string
  description: string
}

const SERVICE_PRESETS = [
  { name: 'Speech Therapy', nameAr: 'علاج النطق', description: 'Evaluation and treatment of speech, language, and communication disorders.' },
  { name: 'Autism Rehabilitation', nameAr: 'تأهيل التوحد', description: 'Applied Behavior Analysis (ABA) and social skills training for children with autism.' },
  { name: 'ADHD Program', nameAr: 'برنامج فرط الحركة', description: 'Cognitive behavioral therapy and attention training for children with ADHD.' },
  { name: 'Shadow Teaching', nameAr: 'التدريس بالظل', description: 'One-on-one in-school support for children with special needs.' },
  { name: 'Occupational Therapy', nameAr: 'العلاج الوظيفي', description: 'Fine motor skills, sensory integration, and daily living skills therapy.' },
  { name: 'Psychological Assessment', nameAr: 'التقييم النفسي', description: 'Comprehensive developmental and psychological evaluations.' },
]

export default function ProviderServices() {
  const [services, setServices] = useState<Service[]>([])
  const [saved, setSaved] = useState(false)

  const addPreset = (preset: typeof SERVICE_PRESETS[0]) => {
    if (services.find((s) => s.name === preset.name)) return
    setServices([...services, { id: `svc_${Date.now()}`, ...preset }])
  }

  const removeService = (id: string) => setServices(services.filter((s) => s.id !== id))

  const handleSave = () => {
    setSaved(true)
    setTimeout(() => setSaved(false), 3000)
  }

  return (
    <div className="max-w-2xl">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">My Services</h1>
        <p className="text-gray-500 mt-1">Select the services you offer — they'll appear on your gallery profile</p>
      </div>

      {/* Preset services */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 mb-6">
        <h2 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
          <Plus size={18} className="text-primary-500" />
          Add Services
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {SERVICE_PRESETS.map((preset) => {
            const isAdded = services.some((s) => s.name === preset.name)
            return (
              <button key={preset.name} onClick={() => addPreset(preset)} disabled={isAdded}
                className={`text-left p-4 rounded-xl border-2 transition-all ${
                  isAdded
                    ? 'border-green-200 bg-green-50 cursor-default'
                    : 'border-gray-200 hover:border-primary-300 hover:bg-primary-50/40 cursor-pointer'
                }`}>
                <div className="flex items-center justify-between mb-1">
                  <span className="font-medium text-sm text-gray-900">{preset.name}</span>
                  {isAdded ? <CheckCircle size={15} className="text-green-500" /> : <Plus size={15} className="text-gray-400" />}
                </div>
                <p className="text-xs text-gray-500 line-clamp-2">{preset.description}</p>
              </button>
            )
          })}
        </div>
      </div>

      {/* Selected services */}
      {services.length > 0 && (
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 mb-6">
          <h2 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
            <Briefcase size={18} className="text-accent-500" />
            Selected Services ({services.length})
          </h2>
          <AnimatePresence>
            {services.map((service) => (
              <motion.div key={service.id} initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, x: 20 }}
                className="flex items-start gap-3 p-4 bg-gray-50 rounded-xl mb-3 group">
                <div className="flex-grow">
                  <p className="font-medium text-sm text-gray-900">{service.name}</p>
                  <p className="text-xs text-gray-500 mt-0.5">{service.description}</p>
                </div>
                <button onClick={() => removeService(service.id)}
                  className="p-1.5 rounded-lg text-gray-400 hover:text-red-500 hover:bg-red-50 transition-all opacity-0 group-hover:opacity-100">
                  <X size={14} />
                </button>
              </motion.div>
            ))}
          </AnimatePresence>

          <motion.button whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.98 }} onClick={handleSave}
            className="flex items-center gap-2 bg-gradient-to-r from-primary-500 to-accent-500 text-white font-semibold px-6 py-2.5 rounded-xl shadow-lg shadow-primary-500/25 text-sm mt-2">
            {saved ? <><CheckCircle size={16} /> Saved!</> : <><Save size={16} /> Save Services</>}
          </motion.button>
        </div>
      )}
    </div>
  )
}
