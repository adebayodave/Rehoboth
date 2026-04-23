import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'

export function AdminLoginPage() {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const navigate = useNavigate()
  const { setAdminSession } = useAuth()

  return (
    <div className="min-h-dvh bg-slate-50 px-4 py-10">
      <div className="mx-auto grid max-w-md gap-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Admin Login</h1>
          <p className="mt-2 text-slate-700">
            Authorized staff only.
          </p>
        </div>

        <form
          className="grid gap-4"
          onSubmit={(e) => {
            e.preventDefault()
            setAdminSession({
              accessToken: 'offline-admin-token',
              refreshToken: 'offline-admin-refresh-token',
              role: 'admin',
            })
            navigate('/admin/dashboard')
          }}
        >
          <label className="grid gap-1 text-sm">
            <span className="font-medium text-slate-800">Username</span>
            <input
              className="rounded-xl border border-slate-200 px-3 py-2 outline-none focus:border-emerald-500"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="admin"
            />
          </label>

          <label className="grid gap-1 text-sm">
            <span className="font-medium text-slate-800">Password</span>
            <input
              type="password"
              className="rounded-xl border border-slate-200 px-3 py-2 outline-none focus:border-emerald-500"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
            />
          </label>

          <button
            type="submit"
            className="inline-flex items-center justify-center rounded-xl bg-emerald-600 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-700"
          >
            Login
          </button>
        </form>
      </div>
    </div>
  )
}

