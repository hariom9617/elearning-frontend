import { useState } from "react"
import { Link } from "react-router-dom"
import { BookOpen, PlayCircle } from "lucide-react"
import { currentUser, courses } from "@/data"
import { Badge, Card } from "@/components/ui"
import { EmptyState } from "@/components/common/EmptyState"

const progressSeed = [64, 32, 88, 45, 100]

export function MyCourses() {
  const [tab, setTab] = useState<"all" | "in-progress" | "completed">("all")
  const enrolled = courses.filter((c) => currentUser.enrolledCourseIds.includes(c.id))
  const list = enrolled.length > 0 ? enrolled : courses.slice(0, 4)

  const withProgress = list.map((c, i) => ({ course: c, progress: progressSeed[i % progressSeed.length] }))
  const filtered =
    tab === "all" ? withProgress : tab === "completed" ? withProgress.filter((c) => c.progress === 100) : withProgress.filter((c) => c.progress < 100)

  return (
    <div>
      <div className="mb-6 flex items-center gap-2 rounded-xl bg-surface-alt p-1.5 w-fit">
        {(["all", "in-progress", "completed"] as const).map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`rounded-lg px-4 py-2 text-sm font-semibold capitalize transition-colors ${
              tab === t ? "bg-white text-brand-700 shadow-soft" : "text-ink-500"
            }`}
          >
            {t.replace("-", " ")}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <EmptyState icon={<BookOpen size={22} />} title="No courses here yet" description="Courses you enroll in will show up in this list." />
      ) : (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {filtered.map(({ course, progress }) => (
            <Card key={course.id} hoverable className="overflow-hidden">
              <img src={course.thumbnail} alt={course.title} className="h-36 w-full object-cover" />
              <div className="p-4">
                <Badge tone="brand" className="mb-2">{course.category}</Badge>
                <Link to={`/courses/${course.slug}`}>
                  <h3 className="line-clamp-2 text-sm font-bold text-ink-900 hover:text-brand-600">{course.title}</h3>
                </Link>
                <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-surface-alt">
                  <div className="h-full rounded-full bg-brand-600" style={{ width: `${progress}%` }} />
                </div>
                <div className="mt-2 flex items-center justify-between text-xs text-ink-500">
                  <span>{progress}% complete</span>
                  {progress === 100 && <Badge tone="green">Completed</Badge>}
                </div>
                <Link
                  to={`/courses/${course.slug}`}
                  className="mt-3 flex items-center justify-center gap-2 rounded-xl bg-brand-50 py-2 text-sm font-bold text-brand-700 hover:bg-brand-100"
                >
                  <PlayCircle size={15} /> {progress === 100 ? "Review" : "Continue"}
                </Link>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}
