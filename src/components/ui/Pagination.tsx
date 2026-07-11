import { ChevronLeft, ChevronRight } from "lucide-react"
import { cn } from "@/utils/cn"

export function Pagination({ page, totalPages, onChange }: { page: number; totalPages: number; onChange: (page: number) => void }) {
  if (totalPages <= 1) return null

  const pages = Array.from({ length: totalPages }, (_, i) => i + 1)

  return (
    <div className="flex items-center justify-center gap-1.5">
      <button
        disabled={page === 1}
        onClick={() => onChange(page - 1)}
        className="flex h-9 w-9 items-center justify-center rounded-lg border border-ink-300/40 text-ink-600 disabled:opacity-40 hover:bg-surface-alt"
      >
        <ChevronLeft size={16} />
      </button>
      {pages.map((p) => (
        <button
          key={p}
          onClick={() => onChange(p)}
          className={cn(
            "h-9 w-9 rounded-lg text-sm font-medium transition-colors",
            p === page ? "bg-brand-600 text-white" : "text-ink-600 hover:bg-surface-alt"
          )}
        >
          {p}
        </button>
      ))}
      <button
        disabled={page === totalPages}
        onClick={() => onChange(page + 1)}
        className="flex h-9 w-9 items-center justify-center rounded-lg border border-ink-300/40 text-ink-600 disabled:opacity-40 hover:bg-surface-alt"
      >
        <ChevronRight size={16} />
      </button>
    </div>
  )
}
