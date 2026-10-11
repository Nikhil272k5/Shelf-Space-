import { Link } from 'react-router-dom'

export default function NotFoundPage() {
  return (
    <div className="text-center py-24 space-y-4">
      <div className="w-16 h-16 rounded-full bg-surface-raised border border-border flex items-center justify-center mx-auto text-accent text-2xl font-bold font-serif">
        404
      </div>
      <h1 className="font-serif text-2xl font-bold text-text-primary">Page Not Found</h1>
      <p className="text-xs text-text-muted max-w-sm mx-auto">
        The page you are looking for doesn't exist or has been moved to another section of the bookstore.
      </p>
      <div>
        <Link
          to="/"
          className="inline-block px-5 py-2.5 rounded bg-accent hover:bg-accent-hover text-white text-xs font-semibold transition-colors"
        >
          Return to Home
        </Link>
      </div>
    </div>
  )
}
