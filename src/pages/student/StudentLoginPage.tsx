import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'

export function StudentLoginPage() {
  const [studentId, setStudentId] = useState('')
  const navigate = useNavigate()
  const { setStudentSession } = useAuth()

  return (
    <div className="mx-auto grid max-w-md gap-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Student Login</h1>
        <p className="mt-2 text-slate-700">
          Enter your Student ID to access your dashboard.
        </p>
      </div>

      <form
        className="grid gap-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
        onSubmit={(e) => {
          e.preventDefault()
          const cleanStudentId = studentId.trim() || 'RHB-2026-0001'
          setStudentSession({
            token: 'offline-student-token',
            student: {
              id: 'offline-student-id',
              fullName: 'Offline Student',
              studentId: cleanStudentId,
              className: 'JSS1',
            },
          })
          navigate('/dashboard/student')
        }}
      >
        <label className="grid gap-1 text-sm">
          <span className="font-medium text-slate-800">Student ID</span>
          <input
            className="rounded-xl border border-slate-200 px-3 py-2 outline-none focus:border-emerald-500"
            value={studentId}
            onChange={(e) => setStudentId(e.target.value)}
            placeholder="e.g. RHB-2026-0001"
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
  )
}

