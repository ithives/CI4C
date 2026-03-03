import type { ProviderType, ApprovalStatus } from '../lib/constants'

export interface ProviderService {
  slug: string
  name: string
  nameAr: string
  description: string
  descriptionAr: string
}

export interface ProviderDocument {
  id: string
  name: string
  type: string
  url: string
  uploadedAt: string
}

export interface ProviderProfile {
  id: string
  userId: string
  organizationName: string
  organizationNameAr: string
  providerType: ProviderType
  description: string
  descriptionAr: string
  location: string
  city: string
  country: string
  phone: string
  email: string
  website?: string
  services: ProviderService[]
  documents: ProviderDocument[]
  photos: string[]
  approvalStatus: ApprovalStatus
  isPublished: boolean
  createdAt: string
  updatedAt: string
}

export interface ProviderInvitation {
  id: string
  email: string
  name: string
  providerType: ProviderType
  token: string
  status: 'pending' | 'accepted' | 'expired'
  sentAt: string
  expiresAt: string
  acceptedAt?: string
}
