import { Navigate, Outlet } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export function StudentProtectedRoute() {
  const { studentSession } = useAuth()
  if (!studentSession) return <Navigate to="/login" replace />
  return <Outlet />
}

