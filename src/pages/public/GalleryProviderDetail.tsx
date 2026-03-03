import { useParams, Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'
import { MapPin, Phone, Mail, Globe, Star, ArrowLeft, CheckCircle } from 'lucide-react'
import { mockGallery } from '../../lib/mockApi'

const TYPE_LABELS: Record<string, string> = {
  school: 'School', hospital: 'Hospital', clinic: 'Clinic',
  rehabilitation_center: 'Rehabilitation Center', individual_therapist: 'Individual Therapist',
  home_care: 'Home Care', training_center: 'Training Center',
}

const TYPE_ICONS: Record<string, string> = {
  school: '🏫', hospital: '🏥', clinic: '🏢',
  rehabilitation_center: '⚕️', individual_therapist: '👨‍⚕️',
  home_care: '🏠', training_center: '📚',
}

const TYPE_COLORS: Record<string, string> = {
  school: 'bg-blue-100 text-blue-700',
  hospital: 'bg-red-100 text-red-700',
  clinic: 'bg-green-100 text-green-700',
  rehabilitation_center: 'bg-purple-100 text-purple-700',
  individual_therapist: 'bg-orange-100 text-orange-700',
  home_care: 'bg-teal-100 text-teal-700',
  training_center: 'bg-indigo-100 text-indigo-700',
}

export default function GalleryProviderDetail() {
  const { locale, id } = useParams<{ locale: string; id: string }>()
  const { t } = useTranslation('gallery')
  const loc = locale || 'en'

  const listing = mockGallery.find((l) => l.id === id)

  if (!listing) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <p className="text-2xl font-bold text-gray-900 mb-3">Provider not found</p>
          <Link to={`/${loc}/gallery`} className="text-primary-600 hover:text-primary-700 font-medium transition-colors">
            ← Back to Gallery
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero banner */}
      <div className="bg-gradient-to-br from-gray-900 via-primary-900 to-secondary-900 py-12 px-4 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full">
          <div className="absolute top-10 right-10 w-64 h-64 bg-primary-500/15 rounded-full blur-3xl" />
          <div className="absolute bottom-10 left-10 w-56 h-56 bg-accent-500/10 rounded-full blur-3xl" />
        </div>
        <div className="max-w-4xl mx-auto relative z-10">
          <Link to={`/${loc}/gallery`}
            className="inline-flex items-center gap-2 text-white/70 hover:text-white text-sm font-medium mb-6 transition-colors">
            <ArrowLeft size={16} /> Back to Gallery
          </Link>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="flex items-start gap-5">
            <div className="w-20 h-20 rounded-2xl bg-white/15 backdrop-blur flex items-center justify-center text-4xl flex-shrink-0 shadow-lg">
              {TYPE_ICONS[listing.providerType] || '🏥'}
            </div>
            <div>
              <div className="flex items-center gap-3 mb-2 flex-wrap">
                <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${TYPE_COLORS[listing.providerType]}`}>
                  {TYPE_LABELS[listing.providerType]}
                </span>
                {listing.rating && (
                  <div className="flex items-center gap-1.5 bg-white/15 backdrop-blur px-3 py-1 rounded-full">
                    <Star size={12} className="text-amber-400 fill-amber-400" />
                    <span className="text-white text-xs font-semibold">{listing.rating}</span>
                    <span className="text-white/60 text-xs">({listing.reviewCount})</span>
                  </div>
                )}
              </div>
              <h1 className="text-2xl md:text-3xl font-bold text-white">{listing.organizationName}</h1>
              <p className="text-white/70 text-sm mt-1 flex items-center gap-1.5">
                <MapPin size={14} /> {listing.city}, {listing.country}
              </p>
            </div>
          </motion.div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Main content */}
          <div className="md:col-span-2 space-y-5">
            {/* About */}
            <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
              className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
              <h2 className="font-bold text-gray-900 mb-3 text-lg">{t('profile.about')}</h2>
              <p className="text-gray-600 text-sm leading-relaxed">{listing.description}</p>
            </motion.div>

            {/* Services */}
            <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}
              className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
              <h2 className="font-bold text-gray-900 mb-4 text-lg">{t('profile.services')}</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {listing.services.map((service) => (
                  <div key={service.slug} className="flex items-center gap-3 p-3 bg-primary-50 rounded-xl">
                    <div className="w-8 h-8 rounded-lg bg-primary-100 flex items-center justify-center flex-shrink-0">
                      <CheckCircle size={15} className="text-primary-600" />
                    </div>
                    <span className="text-sm font-medium text-gray-800">{service.name}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Rating breakdown */}
            {listing.rating && (
              <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
                className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
                <h2 className="font-bold text-gray-900 mb-4 text-lg">{t('rating')}</h2>
                <div className="flex items-center gap-6">
                  <div className="text-center">
                    <p className="text-5xl font-bold text-gray-900">{listing.rating}</p>
                    <div className="flex gap-0.5 justify-center mt-2">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star key={star} size={16}
                          className={star <= Math.round(listing.rating!) ? 'text-amber-400 fill-amber-400' : 'text-gray-200 fill-gray-200'} />
                      ))}
                    </div>
                    <p className="text-xs text-gray-400 mt-1">{listing.reviewCount} {t('reviews')}</p>
                  </div>
                  <div className="flex-grow space-y-2">
                    {[5, 4, 3, 2, 1].map((star) => {
                      const pct = star === 5 ? 65 : star === 4 ? 25 : star === 3 ? 7 : star === 2 ? 2 : 1
                      return (
                        <div key={star} className="flex items-center gap-2">
                          <span className="text-xs text-gray-500 w-4">{star}</span>
                          <Star size={10} className="text-amber-400 fill-amber-400" />
                          <div className="flex-grow h-1.5 bg-gray-100 rounded-full overflow-hidden">
                            <motion.div initial={{ width: 0 }} animate={{ width: `${pct}%` }} transition={{ delay: 0.4, duration: 0.6 }}
                              className="h-full bg-amber-400 rounded-full" />
                          </div>
                          <span className="text-xs text-gray-400 w-7">{pct}%</span>
                        </div>
                      )
                    })}
                  </div>
                </div>
              </motion.div>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-5">
            {/* Contact card */}
            <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
              className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
              <h3 className="font-bold text-gray-900 mb-4">{t('profile.contact')}</h3>
              <div className="space-y-3">
                {listing.phone && (
                  <a href={`tel:${listing.phone}`} className="flex items-center gap-3 text-sm text-gray-600 hover:text-primary-600 transition-colors group">
                    <div className="w-8 h-8 rounded-lg bg-primary-50 group-hover:bg-primary-100 flex items-center justify-center transition-colors">
                      <Phone size={14} className="text-primary-600" />
                    </div>
                    {listing.phone}
                  </a>
                )}
                {listing.email && (
                  <a href={`mailto:${listing.email}`} className="flex items-center gap-3 text-sm text-gray-600 hover:text-primary-600 transition-colors group">
                    <div className="w-8 h-8 rounded-lg bg-primary-50 group-hover:bg-primary-100 flex items-center justify-center transition-colors">
                      <Mail size={14} className="text-primary-600" />
                    </div>
                    <span className="truncate">{listing.email}</span>
                  </a>
                )}
                {listing.website && (
                  <a href={listing.website} target="_blank" rel="noopener noreferrer"
                    className="flex items-center gap-3 text-sm text-gray-600 hover:text-primary-600 transition-colors group">
                    <div className="w-8 h-8 rounded-lg bg-primary-50 group-hover:bg-primary-100 flex items-center justify-center transition-colors">
                      <Globe size={14} className="text-primary-600" />
                    </div>
                    Visit Website
                  </a>
                )}
                <div className="flex items-center gap-3 text-sm text-gray-600">
                  <div className="w-8 h-8 rounded-lg bg-primary-50 flex items-center justify-center">
                    <MapPin size={14} className="text-primary-600" />
                  </div>
                  {listing.city}, {listing.country}
                </div>
              </div>
            </motion.div>

            {/* CTA card */}
            <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
              className="bg-gradient-to-br from-primary-500 to-accent-500 rounded-2xl p-5 text-white shadow-lg shadow-primary-500/25">
              <h3 className="font-bold mb-2">{t('profile.requestAppointment')}</h3>
              <p className="text-sm text-white/80 mb-4">Connect with this provider to discuss how they can help your child.</p>
              <a href={`mailto:${listing.email}?subject=Appointment Request via CL4C`}
                className="block w-full bg-white text-primary-600 font-semibold py-2.5 rounded-xl text-sm text-center hover:bg-white/90 transition-colors">
                {t('profile.requestAppointment')}
              </a>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  )
}
