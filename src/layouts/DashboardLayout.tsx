import { Outlet } from "react-router-dom"
import { Award, BookOpen, LayoutGrid, Settings, Video } from "lucide-react"
import { Sidebar, type SidebarItem } from "@/components/common/Sidebar"
import { DashboardTopbar } from "@/components/common/DashboardTopbar"
import { useDisclosure } from "@/hooks/useDisclosure"
import { currentUser } from "@/data"

const items: SidebarItem[] = [
  { to: "/dashboard", label: "Overview", icon: <LayoutGrid size={18} />, end: true },
  { to: "/dashboard/courses", label: "My Courses", icon: <BookOpen size={18} /> },
  { to: "/dashboard/schedule", label: "Upcoming Classes", icon: <Video size={18} /> },
  { to: "/dashboard/certificates", label: "Certificates", icon: <Award size={18} /> },
  { to: "/dashboard/settings", label: "Settings", icon: <Settings size={18} /> },
]

export function DashboardLayout() {
  const { isOpen, close, toggle } = useDisclosure(false)

  return (
    <div className="flex min-h-screen bg-surface">
      <Sidebar items={items} brandLabel="Student Dashboard" isOpen={isOpen} onClose={close} />
      <div className="flex min-w-0 flex-1 flex-col">
        <DashboardTopbar onMenuClick={toggle} title="My Learning" user={{ name: currentUser.name, avatar: currentUser.avatar, role: "Student" }} />
        <main className="flex-1 p-5 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
