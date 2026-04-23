export function StudentDashboardPage() {
  const cards = [
    {
      label: 'Attendance Percentage',
      value: '95%',
      className:
        'border-emerald-200 bg-gradient-to-br from-emerald-50 to-teal-100 text-emerald-900',
    },
    {
      label: 'Current Week Performance',
      value: '82%',
      className:
        'border-sky-200 bg-gradient-to-br from-sky-50 to-indigo-100 text-indigo-900',
    },
    {
      label: 'Assignment Performance',
      value: '76%',
      className:
        'border-amber-200 bg-gradient-to-br from-amber-50 to-orange-100 text-orange-900',
    },
  ]

  const caRows = [
    { subject: 'Mathematics', firstTest: 16, secondTest: 18 },
    { subject: 'English Studies', firstTest: 15, secondTest: 17 },
    { subject: 'Basic Science', firstTest: 17, secondTest: 19 },
    { subject: 'Social Studies', firstTest: 14, secondTest: 16 },
    { subject: 'Digital Technologies', firstTest: 18, secondTest: 18 },
  ]

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-indigo-200 bg-gradient-to-r from-indigo-600 via-sky-600 to-cyan-600 p-6 text-white shadow-lg">
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="text-xs font-semibold uppercase tracking-wide text-white/80">
              Welcome Back to Rehoboth College
            </div>
            <h1 className="mt-2 text-2xl font-bold md:text-3xl">Student Dashboard</h1>
            <p className="mt-1 text-sm text-white/90">
              Track your weekly progress, CA tests, and overall performance in one view.
            </p>
          </div>
          <img
            src="/rehoboth-logo.png"
            alt="Rehoboth College logo"
            className="size-28 shrink-0 object-contain"
          />
        </div>
      </div>

      <section className="grid gap-4 md:grid-cols-3">
        {cards.map((c) => (
          <div
            key={c.label}
            className={`rounded-2xl border p-5 shadow-md ${c.className}`}
          >
            <div className="text-xs font-semibold uppercase tracking-wide opacity-80">
              {c.label}
            </div>
            <div className="mt-2 text-3xl font-bold">{c.value}</div>
            <div className="mt-3 h-2 w-full rounded-full bg-white/60">
              <div
                className="h-2 rounded-full bg-current"
                style={{ width: c.value }}
              />
            </div>
          </div>
        ))}
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-md">
        <div className="flex items-center justify-between gap-3">
          <div>
            <div className="text-sm font-semibold text-slate-900">
              CA Test Overview
            </div>
            <div className="text-xs text-slate-600">
              Sample table preview for student continuous assessment tests.
            </div>
          </div>
          <div className="rounded-lg bg-sky-100 px-3 py-1 text-xs font-semibold text-sky-700">
            1st & 2nd CA
          </div>
        </div>

        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[560px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-slate-700">
                <th className="px-3 py-2 font-semibold">Subject</th>
                <th className="px-3 py-2 font-semibold">1st Test</th>
                <th className="px-3 py-2 font-semibold">2nd Test</th>
                <th className="px-3 py-2 font-semibold">Total CA</th>
              </tr>
            </thead>
            <tbody>
              {caRows.map((row) => (
                <tr key={row.subject} className="border-b border-slate-100">
                  <td className="px-3 py-2 font-medium text-slate-900">{row.subject}</td>
                  <td className="px-3 py-2 text-slate-700">{row.firstTest}</td>
                  <td className="px-3 py-2 text-slate-700">{row.secondTest}</td>
                  <td className="px-3 py-2 font-semibold text-indigo-700">
                    {row.firstTest + row.secondTest}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  )
}

