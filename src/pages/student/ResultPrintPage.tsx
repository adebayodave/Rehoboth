export function ResultPrintPage() {
  return (
    <div className="mx-auto max-w-3xl bg-white p-6 print:p-0">
      <div className="rounded-2xl border border-slate-200 p-6 print:border-0">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img
              src="/rehoboth-logo.png"
              alt="Rehoboth College logo"
              className="size-12 rounded-2xl border border-slate-200 bg-white object-contain p-1"
            />
            <div>
              <div className="text-lg font-bold text-slate-900">
                Rehoboth School
              </div>
              <div className="text-sm text-slate-600">Result Slip</div>
            </div>
          </div>
          <button
            type="button"
            className="rounded-xl bg-slate-900 px-4 py-2 text-sm font-semibold text-white print:hidden"
            onClick={() => window.print()}
          >
            Print
          </button>
        </div>

        <div className="mt-6 grid gap-2 text-sm text-slate-700 md:grid-cols-2">
          <div>
            <span className="font-semibold text-slate-900">Student:</span> Student
            Name
          </div>
          <div>
            <span className="font-semibold text-slate-900">Class:</span> JSS1
          </div>
          <div>
            <span className="font-semibold text-slate-900">Term:</span> 1st Term
          </div>
          <div>
            <span className="font-semibold text-slate-900">Session:</span> 2025/2026
          </div>
        </div>

        <div className="mt-6 overflow-x-auto">
          <table className="w-full min-w-[700px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-slate-600">
                <th className="py-2 pr-3">Subject</th>
                <th className="py-2 pr-3">CA</th>
                <th className="py-2 pr-3">Exam</th>
                <th className="py-2 pr-3">Total</th>
                <th className="py-2 pr-3">Grade</th>
                <th className="py-2 pr-3">Position</th>
                <th className="py-2 pr-3">Average</th>
              </tr>
            </thead>
            <tbody>
              {[
                { subject: 'Mathematics', ca: 25, exam: 60, total: 85, grade: 'A', pos: 2, avg: 78 },
                { subject: 'English', ca: 22, exam: 55, total: 77, grade: 'B', pos: 4, avg: 78 },
              ].map((r) => (
                <tr key={r.subject} className="border-b border-slate-100">
                  <td className="py-2 pr-3 font-medium text-slate-900">
                    {r.subject}
                  </td>
                  <td className="py-2 pr-3">{r.ca}</td>
                  <td className="py-2 pr-3">{r.exam}</td>
                  <td className="py-2 pr-3 font-semibold text-slate-900">
                    {r.total}
                  </td>
                  <td className="py-2 pr-3">{r.grade}</td>
                  <td className="py-2 pr-3">{r.pos}</td>
                  <td className="py-2 pr-3">{r.avg}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

