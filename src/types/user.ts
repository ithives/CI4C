import type { UserRole, ApprovalStatus } from '../lib/constants'

export interface AppUser {
  uid: string
  email: string
  displayName: string | null
  photoURL: string | null
  role: UserRole
  locale: 'en' | 'ar'
  createdAt: string
}

export interface PatientUser extends AppUser {
  role: 'patient'
  intakeStatus: ApprovalStatus | null
  childName?: string
}

export interface ProviderUser extends AppUser {
  role: 'provider'
  providerProfileId: string | null
  approvalStatus: ApprovalStatus
  inviteToken?: string
}

export interface AdminUser extends AppUser {
  role: 'admin'
}
