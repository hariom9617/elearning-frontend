import { useEffect, useState } from "react"
import { Link, NavLink } from "react-router-dom"
import { GraduationCap, Menu, Search, X } from "lucide-react"
import { Button } from "@/components/ui"

const navLinks = [
  { to: "/", label: "Home" },
  { to: "/courses", label: "Courses" },
  { to: "/dashboard", label: "Dashboard" },
  { to: "/admin/courses", label: "Admin" },
]

export function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    window.addEventListener("scroll", onScroll)
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <header
      className={`sticky top-0 z-40 border-b transition-all duration-300 ${
        scrolled ? "border-ink-300/20 bg-white/90 backdrop-blur-md shadow-soft" : "border-transparent bg-white"
      }`}
    >
      <div className="container-page flex h-18 items-center justify-between gap-6 py-3">
        <Link to="/" className="flex items-center gap-2 shrink-0">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-600 text-white">
            <GraduationCap size={20} />
          </span>
          <span className="text-lg font-extrabold tracking-tight text-ink-900">Skillbridge</span>
        </Link>

        <nav className="hidden lg:flex items-center gap-1">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === "/"}
              className={({ isActive }) =>
                `rounded-lg px-3.5 py-2 text-sm font-semibold transition-colors ${
                  isActive ? "text-brand-600 bg-brand-50" : "text-ink-700 hover:bg-surface-alt"
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden md:flex flex-1 max-w-sm items-center rounded-xl border border-ink-300/40 bg-surface-alt px-3.5 py-2">
          <Search size={16} className="text-ink-400" />
          <input
            placeholder="Search courses..."
            className="w-full bg-transparent px-2 text-sm outline-none placeholder:text-ink-400"
          />
        </div>

        <div className="hidden md:flex items-center gap-2 shrink-0">
          <Link to="/login">
            <Button variant="ghost" size="sm">Log In</Button>
          </Link>
          <Link to="/signup">
            <Button variant="primary" size="sm">Sign Up</Button>
          </Link>
        </div>

        <button className="lg:hidden p-2 text-ink-700" onClick={() => setMobileOpen((v) => !v)} aria-label="Toggle menu">
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {mobileOpen && (
        <div className="lg:hidden border-t border-ink-300/20 bg-white px-5 py-4">
          <div className="mb-4 flex items-center rounded-xl border border-ink-300/40 bg-surface-alt px-3.5 py-2.5">
            <Search size={16} className="text-ink-400" />
            <input placeholder="Search courses..." className="w-full bg-transparent px-2 text-sm outline-none" />
          </div>
          <nav className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === "/"}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `rounded-lg px-3.5 py-2.5 text-sm font-semibold ${isActive ? "text-brand-600 bg-brand-50" : "text-ink-700"}`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>
          <div className="mt-4 flex flex-col gap-2">
            <Link to="/login" onClick={() => setMobileOpen(false)}>
              <Button variant="secondary" fullWidth>Log In</Button>
            </Link>
            <Link to="/signup" onClick={() => setMobileOpen(false)}>
              <Button variant="primary" fullWidth>Sign Up</Button>
            </Link>
          </div>
        </div>
      )}
    </header>
  )
}
