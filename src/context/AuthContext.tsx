import { createContext, useContext, useMemo, useState } from 'react'

type StudentSession = {
  token: string
  student: {
    id: string
    fullName: string
    studentId: string
    className: string
  }
} | null

type AdminSession = {
  accessToken: string
  refreshToken: string
  role: string
} | null

type AuthContextValue = {
  studentSession: StudentSession
  adminSession: AdminSession
  setStudentSession: (v: StudentSession) => void
  setAdminSession: (v: AdminSession) => void
  logoutStudent: () => void
  logoutAdmin: () => void
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [studentSession, setStudentSession] = useState<StudentSession>(null)
  const [adminSession, setAdminSession] = useState<AdminSession>(null)

  const value = useMemo<AuthContextValue>(
    () => ({
      studentSession,
      adminSession,
      setStudentSession,
      setAdminSession,
      logoutStudent: () => setStudentSession(null),
      logoutAdmin: () => setAdminSession(null),
    }),
    [studentSession, adminSession],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}

