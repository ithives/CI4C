export interface ApiResponse<T> {
  data: T
  message?: string
  status: 'success' | 'error'
}

export interface PaginatedResponse<T> {
  items: T[]
  pagination: {
    page: number
    perPage: number
    totalItems: number
    totalPages: number
    hasNext: boolean
    hasPrev: boolean
  }
}

export interface ApiError {
  detail: string
  code: string
  errors?: { field: string; message: string; type: string }[]
}

export interface UploadResponse {
  id: string
  url: string
  name: string
  size: number
  type: string
  uploadedAt: string
}

export interface AdminStats {
  pendingPatients: number
  pendingProviders: number
  activeInvitations: number
  totalUsers: number
  totalProviders: number
  totalPatients: number
}
