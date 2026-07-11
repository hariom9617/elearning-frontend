import { type ReactNode } from "react"
import { NavLink } from "react-router-dom"
import { GraduationCap, X } from "lucide-react"
import { cn } from "@/utils/cn"

export interface SidebarItem {
  to: string
  label: string
  icon: ReactNode
  end?: boolean
}

export function Sidebar({
  items,
  brandLabel,
  isOpen,
  onClose,
}: {
  items: SidebarItem[]
  brandLabel: string
  isOpen: boolean
  onClose: () => void
}) {
  return (
    <>
      {isOpen && <div className="fixed inset-0 z-40 bg-ink-900/40 lg:hidden" onClick={onClose} />}
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-50 flex w-64 flex-col border-r border-ink-300/20 bg-white transition-transform duration-300 lg:sticky lg:top-0 lg:h-screen lg:translate-x-0",
          isOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        <div className="flex h-18 items-center justify-between px-5 py-4">
          <div className="flex items-center gap-2">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-600 text-white">
              <GraduationCap size={20} />
            </span>
            <div className="leading-tight">
              <p className="text-sm font-extrabold text-ink-900">Skillbridge</p>
              <p className="text-xs text-ink-400">{brandLabel}</p>
            </div>
          </div>
          <button onClick={onClose} className="p-1 text-ink-500 lg:hidden">
            <X size={20} />
          </button>
        </div>

        <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-2">
          {items.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              onClick={onClose}
              className={({ isActive }) =>
                cn(
                  "flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-semibold transition-colors",
                  isActive ? "bg-brand-50 text-brand-700" : "text-ink-600 hover:bg-surface-alt"
                )
              }
            >
              {item.icon}
              {item.label}
            </NavLink>
          ))}
        </nav>
      </aside>
    </>
  )
}
