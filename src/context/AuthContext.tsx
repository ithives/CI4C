import { createContext, useContext, useEffect, useState } from 'react'
import type { ReactNode } from 'react'
import type { User } from 'firebase/auth'
import type { UserRole } from '../lib/constants'

interface AuthUser {
  uid: string
  email: string | null
  displayName: string | null
  photoURL: string | null
  role: UserRole
}

interface AuthContextValue {
  user: AuthUser | null
  firebaseUser: User | null
  loading: boolean
  login: (email: string, password: string) => Promise<void>
  loginWithGoogle: () => Promise<void>
  register: (email: string, password: string, name: string) => Promise<void>
  logout: () => Promise<void>
  resetPassword: (email: string) => Promise<void>
  isRole: (role: UserRole) => boolean
  isMockMode: boolean
}

const AuthContext = createContext<AuthContextValue | null>(null)

const ROLE_CLAIM_KEY = 'cl4c_role'
const MOCK_USER_KEY = 'cl4c_mock_user'
const IS_MOCK = import.meta.env.VITE_MOCK_AUTH === 'true'

function getRoleFromStorage(uid: string): UserRole {
  const stored = localStorage.getItem(`${ROLE_CLAIM_KEY}_${uid}`)
  if (stored === 'admin' || stored === 'provider' || stored === 'patient') return stored
  return 'patient'
}

// ─── Mock users for local testing ───────────────────────────────────────────
const MOCK_USERS: Record<string, { uid: string; displayName: string; role: UserRole }> = {
  'patient@test.com':  { uid: 'mock_patient_001',  displayName: 'Ahmed (Patient)',  role: 'patient' },
  'provider@test.com': { uid: 'mock_provider_001', displayName: 'Dr. Sara (Provider)', role: 'provider' },
  'admin@test.com':    { uid: 'mock_admin_001',    displayName: 'Abdelrasoul (Admin)', role: 'admin' },
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (IS_MOCK) {
      // Restore mock session from localStorage
      const saved = localStorage.getItem(MOCK_USER_KEY)
      if (saved) {
        try { setUser(JSON.parse(saved)) } catch { /* ignore */ }
      }
      setLoading(false)
      return
    }

    // Real Firebase path — imported lazily to avoid crashes when no env vars
    let unsubscribe: (() => void) | undefined
    import('../lib/firebase').then(({ auth }) => {
      import('firebase/auth').then(({ onAuthStateChanged }) => {
        unsubscribe = onAuthStateChanged(auth, (fbUser) => {
          if (fbUser) {
            const role = getRoleFromStorage(fbUser.uid)
            setUser({ uid: fbUser.uid, email: fbUser.email, displayName: fbUser.displayName, photoURL: fbUser.photoURL, role })
          } else {
            setUser(null)
          }
          setLoading(false)
        })
      })
    })
    return () => unsubscribe?.()
  }, [])

  // ─── Mock login ─────────────────────────────────────────────────────────
  const login = async (email: string, _password: string) => {
    if (IS_MOCK) {
      const mock = MOCK_USERS[email.toLowerCase()]
      if (!mock) throw new Error('Mock user not found. Use patient@test.com, provider@test.com, or admin@test.com')
      const authUser: AuthUser = { ...mock, email, photoURL: null }
      setUser(authUser)
      localStorage.setItem(MOCK_USER_KEY, JSON.stringify(authUser))
      return
    }
    const { signInWithEmailAndPassword } = await import('firebase/auth')
    const { auth } = await import('../lib/firebase')
    await signInWithEmailAndPassword(auth, email, _password)
  }

  const loginWithGoogle = async () => {
    if (IS_MOCK) {
      const authUser: AuthUser = { uid: 'mock_google_001', email: 'google@test.com', displayName: 'Google User (Patient)', photoURL: null, role: 'patient' }
      setUser(authUser)
      localStorage.setItem(MOCK_USER_KEY, JSON.stringify(authUser))
      return
    }
    const { GoogleAuthProvider, signInWithPopup } = await import('firebase/auth')
    const { auth } = await import('../lib/firebase')
    await signInWithPopup(auth, new GoogleAuthProvider())
  }

  const register = async (email: string, password: string, name: string) => {
    if (IS_MOCK) {
      const authUser: AuthUser = { uid: `mock_new_${Date.now()}`, email, displayName: name, photoURL: null, role: 'patient' }
      setUser(authUser)
      localStorage.setItem(MOCK_USER_KEY, JSON.stringify(authUser))
      return
    }
    const { createUserWithEmailAndPassword, updateProfile } = await import('firebase/auth')
    const { auth } = await import('../lib/firebase')
    const { user: fbUser } = await createUserWithEmailAndPassword(auth, email, password)
    await updateProfile(fbUser, { displayName: name })
    localStorage.setItem(`${ROLE_CLAIM_KEY}_${fbUser.uid}`, 'patient')
  }

  const logout = async () => {
    if (IS_MOCK) {
      setUser(null)
      localStorage.removeItem(MOCK_USER_KEY)
      return
    }
    const { signOut } = await import('firebase/auth')
    const { auth } = await import('../lib/firebase')
    await signOut(auth)
  }

  const resetPassword = async (email: string) => {
    if (IS_MOCK) {
      console.info('[Mock] Password reset email would be sent to:', email)
      return
    }
    const { sendPasswordResetEmail } = await import('firebase/auth')
    const { auth } = await import('../lib/firebase')
    await sendPasswordResetEmail(auth, email)
  }

  const isRole = (role: UserRole) => user?.role === role

  return (
    <AuthContext.Provider value={{ user, firebaseUser: null, loading, login, loginWithGoogle, register, logout, resetPassword, isRole, isMockMode: IS_MOCK }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider')
  return ctx
}
