export function GalleryPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-slate-900">Gallery</h1>
      <p className="text-slate-700">
        Graduation Day, Science Fair, Cultural Day, Sports Competition, and more.
      </p>
      <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
        {[
          'Graduation Day',
          'Science Fair',
          'Cultural Day',
          'Sports Competition',
          'Prize Giving Day',
          'School Life',
        ].map((label) => (
          <div
            key={label}
            className="aspect-[4/3] rounded-2xl border border-slate-200 bg-slate-50 p-4 shadow-sm"
          >
            <div className="text-sm font-semibold text-slate-900">{label}</div>
            <div className="mt-2 text-sm text-slate-600">
              Images will load here from the admin gallery upload.
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

