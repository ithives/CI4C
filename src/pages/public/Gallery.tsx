import { useState, useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import { Link, useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Search, MapPin, Star, ArrowRight, Filter, X } from 'lucide-react'
import { mockGallery } from '../../lib/mockApi'
import type { GalleryFilter } from '../../types/gallery'

const TYPE_LABELS: Record<string, string> = {
  all: 'All Types',
  school: 'School', hospital: 'Hospital', clinic: 'Clinic',
  rehabilitation_center: 'Rehab Center', individual_therapist: 'Therapist',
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

export default function Gallery() {
  const { t } = useTranslation('gallery')
  const { locale } = useParams<{ locale: string }>()
  const loc = locale || 'en'

  const [filters, setFilters] = useState<GalleryFilter>({ providerType: 'all', searchQuery: '' })
  const [showFilters, setShowFilters] = useState(false)

  const listings = mockGallery.filter((l) => l.isPublished)

  const cities = useMemo(() => ['All Cities', ...Array.from(new Set(listings.map((l) => l.city)))], [listings])
  const services = useMemo(() => {
    const all = listings.flatMap((l) => l.services)
    const unique = Array.from(new Map(all.map((s) => [s.slug, s])).values())
    return [{ slug: 'all', name: 'All Services', nameAr: '' }, ...unique]
  }, [listings])

  const filtered = useMemo(() => {
    return listings.filter((l) => {
      const matchType = !filters.providerType || filters.providerType === 'all' || l.providerType === filters.providerType
      const matchCity = !filters.city || filters.city === 'All Cities' || l.city === filters.city
      const matchService = !filters.serviceSlug || filters.serviceSlug === 'all' || l.services.some((s) => s.slug === filters.serviceSlug)
      const matchSearch = !filters.searchQuery || l.organizationName.toLowerCase().includes(filters.searchQuery.toLowerCase())
      return matchType && matchCity && matchService && matchSearch
    })
  }, [listings, filters])

  const clearFilters = () => setFilters({ providerType: 'all', searchQuery: '' })
  const hasFilters = filters.providerType !== 'all' || filters.city || filters.serviceSlug || filters.searchQuery

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero */}
      <section className="bg-gradient-to-br from-gray-900 via-primary-900 to-secondary-900 py-16 px-4 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full">
          <div className="absolute top-10 left-10 w-64 h-64 bg-primary-500/15 rounded-full blur-3xl" />
          <div className="absolute bottom-10 right-10 w-80 h-80 bg-accent-500/10 rounded-full blur-3xl" />
        </div>
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
            className="text-3xl md:text-4xl font-bold text-white mb-3">
            {t('title')}
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.1 }}
            className="text-gray-300 mb-8 max-w-2xl mx-auto">
            {t('subtitle')}
          </motion.p>

          {/* Search bar */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.2 }}
            className="relative max-w-xl mx-auto">
            <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              value={filters.searchQuery || ''}
              onChange={(e) => setFilters((f) => ({ ...f, searchQuery: e.target.value }))}
              placeholder={t('searchPlaceholder')}
              className="w-full bg-white/10 backdrop-blur-md border border-white/20 text-white placeholder-gray-400 pl-11 pr-4 py-3.5 rounded-2xl focus:outline-none focus:ring-2 focus:ring-primary-400/50 focus:border-primary-400/50 transition-all"
            />
          </motion.div>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-4 py-10">
        {/* Type filter pills */}
        <div className="flex flex-wrap gap-2 mb-6">
          {['all', 'school', 'hospital', 'clinic', 'rehabilitation_center', 'individual_therapist'].map((type) => (
            <button key={type}
              onClick={() => setFilters((f) => ({ ...f, providerType: type as any }))}
              className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                filters.providerType === type
                  ? 'bg-primary-500 text-white shadow-md shadow-primary-500/25'
                  : 'bg-white border border-gray-200 text-gray-600 hover:border-primary-300 hover:text-primary-600'
              }`}
            >
              <span>{TYPE_ICONS[type] || '🏥'}</span>
              {TYPE_LABELS[type]}
            </button>
          ))}

          {/* Advanced filters toggle */}
          <button onClick={() => setShowFilters(!showFilters)}
            className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-medium border transition-all ${showFilters ? 'bg-gray-800 text-white border-gray-800' : 'bg-white border-gray-200 text-gray-600 hover:border-gray-300'}`}>
            <Filter size={14} /> Filters
          </button>

          {hasFilters && (
            <button onClick={clearFilters} className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium bg-red-50 text-red-600 border border-red-200 hover:bg-red-100 transition-all">
              <X size={12} /> {t('clearFilters')}
            </button>
          )}
        </div>

        {/* Advanced filters row */}
        {showFilters && (
          <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
            className="flex flex-col sm:flex-row gap-3 mb-6 p-4 bg-white rounded-2xl border border-gray-200 shadow-sm">
            <div className="flex-1">
              <label className="block text-xs font-semibold text-gray-500 mb-1.5 uppercase">{t('filterByCity')}</label>
              <select value={filters.city || 'All Cities'} onChange={(e) => setFilters((f) => ({ ...f, city: e.target.value }))}
                className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm focus:ring-2 focus:ring-primary-500/30 focus:border-primary-500 outline-none bg-white">
                {cities.map((c) => <option key={c}>{c}</option>)}
              </select>
            </div>
            <div className="flex-1">
              <label className="block text-xs font-semibold text-gray-500 mb-1.5 uppercase">{t('filterByService')}</label>
              <select value={filters.serviceSlug || 'all'} onChange={(e) => setFilters((f) => ({ ...f, serviceSlug: e.target.value }))}
                className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm focus:ring-2 focus:ring-primary-500/30 focus:border-primary-500 outline-none bg-white">
                {services.map((s) => <option key={s.slug} value={s.slug}>{s.name}</option>)}
              </select>
            </div>
          </motion.div>
        )}

        {/* Results count */}
        <p className="text-sm text-gray-500 mb-6">
          {t('resultsCount', { count: filtered.length })}
        </p>

        {/* Gallery grid */}
        {filtered.length === 0 ? (
          <div className="text-center py-20">
            <Search size={40} className="text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500">{t('noResults')}</p>
            <button onClick={clearFilters} className="mt-4 text-primary-600 hover:text-primary-700 font-medium text-sm transition-colors">
              {t('clearFilters')}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filtered.map((listing, i) => (
              <motion.div key={listing.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: i * 0.06 }}
                whileHover={{ y: -4 }}
                className="bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-lg transition-all overflow-hidden group">
                  {/* Card header */}
                  <div className="h-2 bg-gradient-to-r from-primary-500 to-accent-500" />

                  <div className="p-5">
                    {/* Avatar + title */}
                    <div className="flex items-start gap-3 mb-4">
                      <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary-100 to-accent-100 flex items-center justify-center text-2xl flex-shrink-0">
                        {TYPE_ICONS[listing.providerType] || '🏥'}
                      </div>
                      <div className="flex-grow min-w-0">
                        <h3 className="font-bold text-gray-900 leading-tight truncate">{listing.organizationName}</h3>
                        <div className="flex items-center gap-2 mt-1 flex-wrap">
                          <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${TYPE_COLORS[listing.providerType] || 'bg-gray-100 text-gray-600'}`}>
                            {TYPE_LABELS[listing.providerType]}
                          </span>
                          <span className="flex items-center gap-0.5 text-xs text-gray-400">
                            <MapPin size={10} />{listing.city}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Rating */}
                    {listing.rating && (
                      <div className="flex items-center gap-1.5 mb-3">
                        <div className="flex gap-0.5">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <Star key={star} size={12}
                              className={star <= Math.round(listing.rating!) ? 'text-amber-400 fill-amber-400' : 'text-gray-200 fill-gray-200'} />
                          ))}
                        </div>
                        <span className="text-xs font-semibold text-gray-700">{listing.rating}</span>
                        <span className="text-xs text-gray-400">({listing.reviewCount} {t('reviews')})</span>
                      </div>
                    )}

                    {/* Services */}
                    <div className="flex flex-wrap gap-1.5 mb-5">
                      {listing.services.slice(0, 3).map((s) => (
                        <span key={s.slug} className="px-2 py-0.5 bg-primary-50 text-primary-700 rounded-full text-xs font-medium">{s.name}</span>
                      ))}
                      {listing.services.length > 3 && (
                        <span className="px-2 py-0.5 bg-gray-100 text-gray-500 rounded-full text-xs">+{listing.services.length - 3}</span>
                      )}
                    </div>

                    {/* CTA */}
                    <Link to={`/${loc}/gallery/${listing.id}`}
                      className="flex items-center justify-between w-full px-4 py-2.5 bg-gray-50 group-hover:bg-primary-50 border border-gray-200 group-hover:border-primary-200 rounded-xl text-sm font-semibold text-gray-700 group-hover:text-primary-700 transition-all">
                      {t('viewProfile')}
                      <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
