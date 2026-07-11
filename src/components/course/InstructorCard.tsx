import { BookOpen, Users } from "lucide-react"
import type { Instructor } from "@/types"
import { Card, Rating } from "@/components/ui"
import { formatCount } from "@/utils/format"

export function InstructorCard({ instructor }: { instructor: Instructor }) {
  return (
    <Card hoverable className="flex flex-col items-center p-6 text-center">
      <img src={instructor.avatar} alt={instructor.name} className="h-20 w-20 rounded-full object-cover ring-4 ring-brand-50" />
      <h3 className="mt-4 font-bold text-ink-900">{instructor.name}</h3>
      <p className="text-sm text-ink-500">{instructor.designation}</p>
      <div className="mt-3 flex items-center gap-4 text-xs text-ink-500">
        <Rating value={instructor.rating} size={12} />
        <span className="flex items-center gap-1"><BookOpen size={12} /> {instructor.coursesCount} courses</span>
        <span className="flex items-center gap-1"><Users size={12} /> {formatCount(instructor.studentsCount)}</span>
      </div>
    </Card>
  )
}
