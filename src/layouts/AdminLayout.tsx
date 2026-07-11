import { Outlet } from "react-router-dom"
import { BookOpen, LayoutGrid, Users } from "lucide-react"
import { Sidebar, type SidebarItem } from "@/components/common/Sidebar"
import { DashboardTopbar } from "@/components/common/DashboardTopbar"
import { useDisclosure } from "@/hooks/useDisclosure"
import { users } from "@/data"

const items: SidebarItem[] = [
  { to: "/admin/courses", label: "Courses", icon: <BookOpen size={18} /> },
  { to: "/admin/users", label: "Users", icon: <Users size={18} /> },
  { to: "/admin", label: "Overview", icon: <LayoutGrid size={18} />, end: true },
]

const adminUser = users.find((u) => u.role === "Admin")!

export function AdminLayout() {
  const { isOpen, close, toggle } = useDisclosure(false)

  return (
    <div className="flex min-h-screen bg-surface">
      <Sidebar items={items} brandLabel="Admin Panel" isOpen={isOpen} onClose={close} />
      <div className="flex min-w-0 flex-1 flex-col">
        <DashboardTopbar onMenuClick={toggle} title="Course Management" user={{ name: adminUser.name, avatar: adminUser.avatar, role: "Admin" }} />
        <main className="flex-1 p-5 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
