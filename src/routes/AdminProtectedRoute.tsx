import { Navigate, Outlet } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export function AdminProtectedRoute() {
  const { adminSession } = useAuth()
  if (!adminSession) return <Navigate to="/admin/login" replace />
  return <Outlet />
}

