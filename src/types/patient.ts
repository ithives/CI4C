import type { ApprovalStatus } from '../lib/constants'

export interface UploadedDocument {
  id: string
  name: string
  size: number
  type: string
  url?: string
  previewUrl?: string
  uploadedAt: string
}

export interface PatientIntakeData {
  documents: UploadedDocument[]
  child: {
    fullName: string
    nationality: string
    gender: 'male' | 'female'
    dateOfBirth: string
    birthplace: string
  }
  guardian: {
    name: string
    phone: string
    email: string
    address: string
    referralReason: string
  }
  caseSummary: {
    title: string
    problemDescription: string
  }
  medicalHistory: {
    surgeries: boolean
    seizures: boolean
    hearingProblems: boolean
    visionProblems: boolean
    speechProblems: boolean
    allergies: boolean
    currentMedications: string[]
  }
  consent: boolean
  locale: 'en' | 'ar'
}

export interface PatientRecord {
  id: string
  userId: string
  intakeData: PatientIntakeData
  approvalStatus: ApprovalStatus
  adminNotes?: string
  submittedAt: string
  reviewedAt?: string
  zohoContactId?: string
  zohoLeadId?: string
}
