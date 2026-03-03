import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'
import { Image, Eye, EyeOff, MapPin, Star } from 'lucide-react'
import { mockGallery } from '../../lib/mockApi'
import type { GalleryListing } from '../../types/gallery'

const TYPE_LABELS: Record<string, string> = {
  school: 'School', hospital: 'Hospital', clinic: 'Clinic',
  rehabilitation_center: 'Rehab Center', individual_therapist: 'Therapist',
  home_care: 'Home Care', training_center: 'Training Center',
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

export default function AdminGallery() {
  const { t } = useTranslation('admin')
  const [listings, setListings] = useState<GalleryListing[]>(mockGallery)

  const togglePublish = (id: string) => {
    setListings((prev) => prev.map((l) => l.id === id ? { ...l, isPublished: !l.isPublished } : l))
  }

  const published = listings.filter((l) => l.isPublished).length
  const unpublished = listings.length - published

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
          <Image size={22} className="text-accent-500" />
          {t('gallery.title')}
        </h1>
        <p className="text-gray-500 mt-1 text-sm">{t('gallery.subtitle')}</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        {[
          { label: 'Total Listings', value: listings.length, color: 'text-gray-600', bg: 'bg-gray-50' },
          { label: t('gallery.published'), value: published, color: 'text-green-600', bg: 'bg-green-50' },
          { label: t('gallery.unpublished'), value: unpublished, color: 'text-amber-600', bg: 'bg-amber-50' },
          { label: 'Avg. Rating', value: '4.6★', color: 'text-accent-600', bg: 'bg-accent-50' },
        ].map((s, i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }}
            className={`${s.bg} rounded-2xl p-4 border border-gray-100`}>
            <p className={`text-2xl font-bold ${s.color}`}>{s.value}</p>
            <p className="text-xs text-gray-500 mt-1">{s.label}</p>
          </motion.div>
        ))}
      </div>

      {/* Listings grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {listings.map((listing, i) => (
          <motion.div key={listing.id} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }}
            className={`bg-white rounded-2xl border-2 transition-all shadow-sm ${listing.isPublished ? 'border-green-200' : 'border-gray-200 opacity-75'}`}>
            <div className="p-5">
              <div className="flex items-start justify-between gap-3 mb-3">
                <div className="flex items-start gap-3">
                  {/* Avatar */}
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary-400 to-accent-500 flex items-center justify-center text-white font-bold text-lg flex-shrink-0">
                    {listing.organizationName[0]}
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 text-sm leading-tight">{listing.organizationName}</h3>
                    <div className="flex items-center gap-1.5 mt-1">
                      <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${TYPE_COLORS[listing.providerType] || 'bg-gray-100 text-gray-600'}`}>
                        {TYPE_LABELS[listing.providerType] || listing.providerType}
                      </span>
                      <span className="flex items-center gap-0.5 text-xs text-gray-500">
                        <MapPin size={10} />{listing.city}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Publish toggle */}
                <button
                  onClick={() => togglePublish(listing.id)}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition-all flex-shrink-0 ${
                    listing.isPublished
                      ? 'bg-green-100 text-green-700 hover:bg-red-50 hover:text-red-600'
                      : 'bg-gray-100 text-gray-600 hover:bg-green-50 hover:text-green-700'
                  }`}
                >
                  {listing.isPublished
                    ? <><Eye size={13} />{t('gallery.published')}</>
                    : <><EyeOff size={13} />{t('gallery.unpublished')}</>
                  }
                </button>
              </div>

              {/* Services */}
              <div className="flex flex-wrap gap-1.5 mb-3">
                {listing.services.slice(0, 3).map((s) => (
                  <span key={s.slug} className="px-2 py-0.5 bg-primary-50 text-primary-700 rounded-full text-xs">{s.name}</span>
                ))}
                {listing.services.length > 3 && (
                  <span className="px-2 py-0.5 bg-gray-100 text-gray-500 rounded-full text-xs">+{listing.services.length - 3}</span>
                )}
              </div>

              {/* Rating */}
              {listing.rating && (
                <div className="flex items-center gap-1 text-xs text-gray-500">
                  <Star size={11} className="text-amber-400 fill-amber-400" />
                  <span className="font-medium text-gray-700">{listing.rating}</span>
                  <span>({listing.reviewCount} reviews)</span>
                </div>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
