export function NewsPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-slate-900">News & Announcements</h1>
      <div className="grid gap-4">
        {[
          { title: 'Resumption Date', body: 'School resumes on Monday.' },
          { title: 'Exam Timetable', body: 'Timetable will be published soon.' },
          { title: 'PTA Notice', body: 'Next PTA meeting is scheduled this month.' },
          { title: 'Admission Updates', body: 'Admissions are currently open.' },
        ].map((n) => (
          <article
            key={n.title}
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
          >
            <div className="text-sm font-semibold text-slate-900">{n.title}</div>
            <p className="mt-2 text-sm text-slate-700">{n.body}</p>
          </article>
        ))}
      </div>
    </div>
  )
}

