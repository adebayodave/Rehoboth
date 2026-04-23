import { Link } from 'react-router-dom'

export function NotFoundPage() {
  return (
    <div className="grid place-items-center py-16">
      <div className="max-w-md text-center">
        <div className="text-5xl font-bold text-slate-900">404</div>
        <div className="mt-2 text-lg font-semibold text-slate-900">
          Page not found
        </div>
        <p className="mt-2 text-slate-700">
          The page you’re looking for doesn’t exist.
        </p>
        <Link
          to="/"
          className="mt-6 inline-flex rounded-xl bg-emerald-600 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-700"
        >
          Go Home
        </Link>
      </div>
    </div>
  )
}

