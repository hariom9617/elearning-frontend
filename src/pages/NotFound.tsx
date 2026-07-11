import { Link } from "react-router-dom"
import { Home } from "lucide-react"
import { Button } from "@/components/ui"

export function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-surface px-6 text-center">
      <p className="text-sm font-bold uppercase tracking-widest text-brand-600">404 Error</p>
      <h1 className="mt-3 text-4xl font-extrabold text-ink-900">Page not found</h1>
      <p className="mt-3 max-w-sm text-sm text-ink-500">The page you're looking for doesn't exist or may have been moved.</p>
      <Link to="/" className="mt-6">
        <Button icon={<Home size={16} />}>Back to Home</Button>
      </Link>
    </div>
  )
}
