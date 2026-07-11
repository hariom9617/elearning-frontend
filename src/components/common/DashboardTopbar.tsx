import { Bell, LogOut, Menu, Search, Settings, User } from "lucide-react"
import { Link } from "react-router-dom"
import { Avatar } from "@/components/ui"
import { Dropdown, DropdownItem } from "@/components/ui/Dropdown"

export function DashboardTopbar({ onMenuClick, title, user }: { onMenuClick: () => void; title: string; user: { name: string; avatar: string; role: string } }) {
  return (
    <header className="sticky top-0 z-30 flex h-18 items-center justify-between gap-4 border-b border-ink-300/20 bg-white/90 backdrop-blur-md px-5 py-3">
      <div className="flex items-center gap-3">
        <button onClick={onMenuClick} className="p-1.5 text-ink-600 lg:hidden">
          <Menu size={22} />
        </button>
        <h1 className="text-lg font-extrabold text-ink-900">{title}</h1>
      </div>

      <div className="hidden md:flex flex-1 max-w-sm items-center rounded-xl border border-ink-300/40 bg-surface-alt px-3.5 py-2">
        <Search size={16} className="text-ink-400" />
        <input placeholder="Search..." className="w-full bg-transparent px-2 text-sm outline-none" />
      </div>

      <div className="flex items-center gap-3">
        <button className="relative p-2 text-ink-600 hover:bg-surface-alt rounded-full">
          <Bell size={19} />
          <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-coral-accent" />
        </button>
        <Dropdown
          trigger={
            <div className="flex cursor-pointer items-center gap-2.5">
              <Avatar src={user.avatar} alt={user.name} size="sm" />
              <div className="hidden sm:block leading-tight text-left">
                <p className="text-sm font-semibold text-ink-800">{user.name}</p>
                <p className="text-xs text-ink-400">{user.role}</p>
              </div>
            </div>
          }
        >
          <DropdownItem><User size={15} /> Profile</DropdownItem>
          <DropdownItem><Settings size={15} /> Settings</DropdownItem>
          <Link to="/login"><DropdownItem danger><LogOut size={15} /> Log Out</DropdownItem></Link>
        </Dropdown>
      </div>
    </header>
  )
}
