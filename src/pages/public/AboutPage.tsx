export function AboutPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">About Rehoboth School</h1>
        <p className="mt-2 text-slate-700">
          We are committed to academic excellence, strong values, and measurable
          student progress.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="text-sm font-semibold text-slate-900">History</div>
          <p className="mt-2 text-sm text-slate-700">
            A growing school with a record of strong student outcomes.
          </p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="text-sm font-semibold text-slate-900">Mission</div>
          <p className="mt-2 text-sm text-slate-700">
            Deliver quality education and guidance for every learner.
          </p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="text-sm font-semibold text-slate-900">Vision</div>
          <p className="mt-2 text-sm text-slate-700">
            Raise confident students equipped for success.
          </p>
        </div>
      </div>
    </div>
  )
}

