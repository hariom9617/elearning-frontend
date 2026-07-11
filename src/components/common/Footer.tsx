import { Link } from "react-router-dom"
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaTwitter } from "react-icons/fa"
import { GraduationCap, Mail, MapPin, Phone } from "lucide-react"
import { categories } from "@/data"

const quickLinks = [
  { label: "About Us", to: "/" },
  { label: "Courses", to: "/courses" },
  { label: "Become an Instructor", to: "/" },
  { label: "Careers", to: "/" },
  { label: "Blog", to: "/" },
]

export function Footer() {
  return (
    <footer className="border-t border-ink-300/20 bg-ink-900 text-ink-300">
      <div className="container-page grid grid-cols-1 gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Link to="/" className="flex items-center gap-2">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-500 text-white">
              <GraduationCap size={20} />
            </span>
            <span className="text-lg font-extrabold text-white">Skillbridge</span>
          </Link>
          <p className="mt-4 text-sm leading-relaxed">
            Practical, project-based courses taught by industry practitioners. Learn at your pace, build a real portfolio.
          </p>
          <div className="mt-5 flex gap-3">
            {[FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn].map((Icon, i) => (
              <a key={i} href="#" className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 hover:bg-brand-500 transition-colors">
                <Icon size={14} />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="mb-4 text-sm font-bold uppercase tracking-wide text-white">Quick Links</h4>
          <ul className="space-y-2.5 text-sm">
            {quickLinks.map((link) => (
              <li key={link.label}>
                <Link to={link.to} className="hover:text-white transition-colors">{link.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="mb-4 text-sm font-bold uppercase tracking-wide text-white">Categories</h4>
          <ul className="space-y-2.5 text-sm">
            {categories.slice(0, 5).map((cat) => (
              <li key={cat.id}>
                <Link to="/courses" className="hover:text-white transition-colors">{cat.name}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="mb-4 text-sm font-bold uppercase tracking-wide text-white">Contact Us</h4>
          <ul className="space-y-3 text-sm">
            <li className="flex items-start gap-2.5"><MapPin size={16} className="mt-0.5 shrink-0" /> 148 Learning Ave, San Francisco, CA</li>
            <li className="flex items-center gap-2.5"><Phone size={16} className="shrink-0" /> +1 (415) 555-0182</li>
            <li className="flex items-center gap-2.5"><Mail size={16} className="shrink-0" /> support@skillbridge.com</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10 py-5">
        <p className="container-page text-center text-xs text-ink-400">
          © 2026 Skillbridge Learning Inc. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
