export function AdminDashboardPage() {
  return (
    <div className="space-y-6">
      <div className="rounded-2xl bg-white p-5 shadow-sm">
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="text-xs font-semibold text-slate-600">Overview</div>
            <div className="mt-1 text-lg font-bold text-slate-900">
              Welcome, Admin
            </div>
            <p className="mt-2 text-sm text-slate-700">
              Use the left sidebar to manage students, results, promotions, news, and
              gallery.
            </p>
          </div>
          <img
            src="/rehoboth-logo.png"
            alt="Rehoboth College logo"
            className="size-20 shrink-0 object-contain"
          />
        </div>
      </div>
    </div>
  )
}

