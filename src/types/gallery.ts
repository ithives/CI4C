import type { ProviderType } from '../lib/constants'

export interface GalleryListing {
  id: string
  providerProfileId: string
  organizationName: string
  organizationNameAr: string
  providerType: ProviderType
  description: string
  descriptionAr: string
  city: string
  country: string
  phone: string
  email: string
  website?: string
  photo?: string
  services: { slug: string; name: string; nameAr: string }[]
  rating?: number
  reviewCount?: number
  isPublished: boolean
}

export interface GalleryFilter {
  providerType?: ProviderType | 'all'
  city?: string
  serviceSlug?: string
  searchQuery?: string
}
