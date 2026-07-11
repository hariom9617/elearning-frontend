import { Navigate, useParams } from "react-router-dom"
import { Award, Calendar, CheckCircle2, Mail, Phone, PlayCircle } from "lucide-react"
import { courses, getCourseById, users } from "@/data"
import { Avatar, Badge, Button, Card } from "@/components/ui"
import { formatDate } from "@/utils/format"

const statusTone = { Active: "green", Inactive: "gray", Suspended: "red" } as const

export function AdminUserProfile() {
  const { id } = useParams()
  const user = users.find((u) => u.id === id)

  if (!user) return <Navigate to="/admin/users" replace />

  const enrolled = user.enrolledCourseIds.map((cid) => getCourseById(cid)).filter(Boolean)

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-[320px_1fr]">
      <div className="space-y-6">
        <Card className="flex flex-col items-center p-6 text-center">
          <Avatar src={user.avatar} alt={user.name} size="xl" ring />
          <h2 className="mt-4 font-bold text-ink-900">{user.name}</h2>
          <p className="text-sm text-ink-500">{user.role}</p>
          <Badge tone={statusTone[user.status]} className="mt-3">{user.status}</Badge>
          <div className="mt-5 grid w-full grid-cols-2 gap-3 border-t border-ink-300/15 pt-5">
            <div>
              <p className="text-lg font-extrabold text-ink-900">{enrolled.length}</p>
              <p className="text-xs text-ink-500">Courses</p>
            </div>
            <div>
              <p className="text-lg font-extrabold text-ink-900">{user.certificatesCount}</p>
              <p className="text-xs text-ink-500">Certificates</p>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <h3 className="mb-4 font-bold text-ink-900">Personal Information</h3>
          <div className="space-y-3 text-sm">
            <div className="flex items-center gap-2.5 text-ink-600"><Mail size={15} className="text-ink-400" /> {user.email}</div>
            <div className="flex items-center gap-2.5 text-ink-600"><Phone size={15} className="text-ink-400" /> {user.mobile}</div>
            <div className="flex items-center gap-2.5 text-ink-600"><Calendar size={15} className="text-ink-400" /> Joined {formatDate(user.joinDate)}</div>
          </div>
        </Card>

        <Card className="p-6">
          <h3 className="mb-4 font-bold text-ink-900">Account Information</h3>
          <div className="space-y-3 text-sm text-ink-600">
            <div className="flex justify-between"><span>User ID</span><span className="font-medium text-ink-800">{user.id}</span></div>
            <div className="flex justify-between"><span>Role</span><span className="font-medium text-ink-800">{user.role}</span></div>
            <div className="flex justify-between"><span>Status</span><span className="font-medium text-ink-800">{user.status}</span></div>
          </div>
          <div className="mt-5 flex gap-2">
            <Button variant="secondary" fullWidth size="sm">Edit</Button>
            <Button variant="danger" fullWidth size="sm">Suspend</Button>
          </div>
        </Card>
      </div>

      <div className="space-y-6">
        <div>
          <h3 className="mb-4 font-bold text-ink-900">Enrolled Courses</h3>
          {enrolled.length === 0 ? (
            <Card className="p-6 text-center text-sm text-ink-500">No courses enrolled yet.</Card>
          ) : (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {enrolled.map((course) => course && (
                <Card key={course.id} className="flex items-center gap-3 p-3">
                  <img src={course.thumbnail} alt={course.title} className="h-14 w-20 shrink-0 rounded-lg object-cover" />
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-ink-900">{course.title}</p>
                    <p className="text-xs text-ink-500">{course.category}</p>
                  </div>
                </Card>
              ))}
            </div>
          )}
        </div>

        <div>
          <h3 className="mb-4 font-bold text-ink-900">Certificates</h3>
          {user.certificatesCount === 0 ? (
            <Card className="p-6 text-center text-sm text-ink-500">No certificates earned yet.</Card>
          ) : (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {courses.slice(0, user.certificatesCount).map((course) => (
                <Card key={course.id} className="flex items-center gap-3 p-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-amber-50 text-amber-accent">
                    <Award size={18} />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-ink-900">{course.title}</p>
                    <p className="text-xs text-ink-500">Completed {formatDate(course.updatedAt)}</p>
                  </div>
                </Card>
              ))}
            </div>
          )}
        </div>

        <div>
          <h3 className="mb-4 font-bold text-ink-900">Recent Activity</h3>
          <Card className="p-5">
            <div className="space-y-4 text-sm">
              <div className="flex items-start gap-3">
                <CheckCircle2 size={17} className="mt-0.5 shrink-0 text-emerald-600" />
                <span className="text-ink-700">Completed a lecture in <strong>{enrolled[0]?.title ?? "a course"}</strong></span>
              </div>
              <div className="flex items-start gap-3">
                <PlayCircle size={17} className="mt-0.5 shrink-0 text-brand-600" />
                <span className="text-ink-700">Started watching new lecture content</span>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}
