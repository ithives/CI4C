export const ACCEPTED_DOC_TYPES = {
  'application/pdf': ['.pdf'],
  'image/jpeg': ['.jpg', '.jpeg'],
  'image/png': ['.png'],
}

export const MAX_FILE_SIZE_MB = 10
export const MAX_FILE_SIZE_BYTES = MAX_FILE_SIZE_MB * 1024 * 1024
export const MAX_FILES = 5

export const PROVIDER_TYPES = [
  'school',
  'hospital',
  'clinic',
  'rehabilitation_center',
  'individual_therapist',
  'home_care',
  'training_center',
] as const

export type ProviderType = typeof PROVIDER_TYPES[number]

export const APPROVAL_STATUSES = ['pending', 'approved', 'rejected'] as const
export type ApprovalStatus = typeof APPROVAL_STATUSES[number]

export const USER_ROLES = ['patient', 'provider', 'admin'] as const
export type UserRole = typeof USER_ROLES[number]

export const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:8000/api/v1'
