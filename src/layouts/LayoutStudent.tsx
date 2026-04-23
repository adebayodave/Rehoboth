import { Outlet } from 'react-router-dom'

export function LayoutStudent() {
  const sidebarItems = [
    'Dashboard',
    'Result Checking',
    'Teacher Comment',
    'Assignment Performance',
    'Promotion Status',
    'Profile',
    'Logout',
  ]

  return (
    <div className="min-h-dvh bg-gradient-to-br from-cyan-50 via-sky-50 to-indigo-100">
      <div className="mx-auto flex w-full max-w-7xl gap-4 px-4 py-6">
        <aside className="hidden w-72 shrink-0 rounded-2xl border border-sky-100 bg-white/90 p-4 shadow-lg md:flex md:min-h-[calc(100dvh-3rem)] md:flex-col">
          <div className="text-xs font-semibold uppercase tracking-wide text-sky-700">
            Student Portal
          </div>

          <div className="mt-4 rounded-2xl bg-gradient-to-br from-sky-500 to-indigo-600 p-4 text-white shadow-md">
            <div className="mx-auto size-24 rounded-2xl border-4 border-white/50 bg-white/25" />
            <div className="mt-3 text-center text-base font-bold">Student Name</div>
            <div className="text-center text-xs text-white/90">RHB-2026-0001</div>
            <div className="mt-1 text-center text-xs text-white/90">JSS1</div>
          </div>

          <nav className="mt-4 flex flex-1 flex-col gap-2 text-sm text-slate-700">
            {sidebarItems.map((item) => (
              <div
                key={item}
                className={[
                  'flex flex-1 items-center rounded-xl px-3 py-2 font-medium transition',
                  item === 'Dashboard'
                    ? 'bg-gradient-to-r from-sky-600 to-indigo-600 text-white'
                    : item === 'Logout'
                      ? 'bg-rose-50 text-rose-700 hover:bg-rose-100'
                      : 'bg-slate-50 text-slate-700 hover:bg-sky-50',
                ].join(' ')}
              >
                {item}
              </div>
            ))}
          </nav>
          <div className="mt-3 rounded-xl bg-emerald-50 px-3 py-2 text-xs font-medium text-emerald-700">
            Promotion Status: Promoted to JSS2
          </div>
        </aside>
        <main className="min-w-0 flex-1">
          <Outlet />
        </main>
      </div>
    </div>
  )
}

