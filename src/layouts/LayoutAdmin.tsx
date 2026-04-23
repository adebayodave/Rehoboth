import { Outlet } from 'react-router-dom'

export function LayoutAdmin() {
  return (
    <div className="min-h-dvh bg-slate-50">
      <div className="mx-auto flex w-full max-w-7xl gap-4 px-4 py-6">
        <aside className="hidden w-72 shrink-0 rounded-xl bg-white p-4 shadow-sm md:block">
          <div className="text-sm font-semibold text-slate-900">
            Admin Dashboard
          </div>
          <nav className="mt-4 space-y-2 text-sm text-slate-700">
            <div className="rounded-lg bg-slate-100 px-3 py-2 font-medium">
              Dashboard
            </div>
            <div className="px-3 py-2">Register Student</div>
            <div className="px-3 py-2">Manage Students</div>
            <div className="px-3 py-2">Input Results</div>
            <div className="px-3 py-2">Weekly Comments</div>
            <div className="px-3 py-2">Assignments</div>
            <div className="px-3 py-2">Promotion Control</div>
            <div className="px-3 py-2">News Posting</div>
            <div className="px-3 py-2">Gallery Upload</div>
            <div className="px-3 py-2">Admissions</div>
            <div className="px-3 py-2">Settings</div>
            <div className="px-3 py-2 text-rose-700">Logout</div>
          </nav>
        </aside>
        <main className="min-w-0 flex-1">
          <Outlet />
        </main>
      </div>
    </div>
  )
}

