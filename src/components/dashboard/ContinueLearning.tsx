import { Link } from "react-router-dom"
import { PlayCircle } from "lucide-react"
import { Card } from "@/components/ui"
import type { Course } from "@/types"

const progressSeed = [64, 32, 88]

export function ContinueLearning({ courses }: { courses: Course[] }) {
  return (
    <Card className="p-5">
      <h3 className="mb-4 font-bold text-ink-900">Continue Learning</h3>
      <div className="space-y-4">
        {courses.map((course, i) => {
          const progress = progressSeed[i % progressSeed.length]
          return (
            <Link key={course.id} to={`/courses/${course.slug}`} className="flex items-center gap-4 rounded-xl p-2 hover:bg-surface-alt">
              <img src={course.thumbnail} alt={course.title} className="h-16 w-24 shrink-0 rounded-lg object-cover" />
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold text-ink-900">{course.title}</p>
                <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-surface-alt">
                  <div className="h-full rounded-full bg-brand-600" style={{ width: `${progress}%` }} />
                </div>
                <p className="mt-1.5 text-xs text-ink-500">{progress}% complete</p>
              </div>
              <PlayCircle size={22} className="shrink-0 text-brand-600" />
            </Link>
          )
        })}
      </div>
    </Card>
  )
}
