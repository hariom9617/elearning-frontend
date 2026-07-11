import { BookOpen, DollarSign, GraduationCap, Users } from "lucide-react"
import { courses, users } from "@/data"
import { StatCard } from "@/components/common/StatCard"
import { Badge, Card, Rating } from "@/components/ui"
import { formatPrice } from "@/utils/format"
import { Link } from "react-router-dom"

export function AdminOverview() {
  const totalRevenue = courses.reduce((sum, c) => sum + c.price * (c.studentsCount % 40), 0)
  const students = users.filter((u) => u.role === "Student").length
  const topCourses = [...courses].sort((a, b) => b.studentsCount - a.studentsCount).slice(0, 5)

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatCard icon={<BookOpen size={20} />} label="Total Courses" value={`${courses.length}`} tone="brand" trend="+3 this month" />
        <StatCard icon={<Users size={20} />} label="Total Students" value={`${students}`} tone="green" trend="+12% growth" />
        <StatCard icon={<GraduationCap size={20} />} label="Total Instructors" value={`${users.filter((u) => u.role === "Instructor").length}`} tone="amber" />
        <StatCard icon={<DollarSign size={20} />} label="Est. Revenue" value={formatPrice(totalRevenue)} tone="coral" trend="+8% this month" />
      </div>

      <Card className="p-6">
        <div className="mb-5 flex items-center justify-between">
          <h3 className="font-bold text-ink-900">Top Performing Courses</h3>
          <Link to="/admin/courses" className="text-sm font-semibold text-brand-600 hover:underline">View all</Link>
        </div>
        <div className="space-y-3">
          {topCourses.map((course) => (
            <div key={course.id} className="flex items-center gap-4 rounded-xl p-2 hover:bg-surface-alt">
              <img src={course.thumbnail} alt={course.title} className="h-12 w-16 shrink-0 rounded-lg object-cover" />
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold text-ink-900">{course.title}</p>
                <p className="text-xs text-ink-500">{course.studentsCount.toLocaleString()} students</p>
              </div>
              <Rating value={course.rating} showValue={false} size={13} />
              <Badge tone={course.status === "Published" ? "green" : "gray"}>{course.status}</Badge>
            </div>
          ))}
        </div>
      </Card>
    </div>
  )
}
