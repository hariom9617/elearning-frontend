import { Link } from "react-router-dom"
import { Clock, Heart, Users } from "lucide-react"
import type { Course } from "@/types"
import { getInstructorById } from "@/data"
import { Badge, Card, Rating } from "@/components/ui"
import { formatCount, formatPrice } from "@/utils/format"
import { useState } from "react"

export function CourseCard({ course }: { course: Course }) {
  const instructor = getInstructorById(course.instructorId)
  const [wishlisted, setWishlisted] = useState(false)

  return (
    <Card hoverable className="group flex flex-col overflow-hidden">
      <Link to={`/courses/${course.slug}`} className="relative block overflow-hidden">
        <img
          src={course.thumbnail}
          alt={course.title}
          className="h-44 w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute left-3 top-3 flex gap-2">
          <Badge tone="brand">{course.category}</Badge>
          {course.bestseller && <Badge tone="amber">Bestseller</Badge>}
        </div>
        <button
          onClick={(e) => {
            e.preventDefault()
            setWishlisted((v) => !v)
          }}
          className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-ink-600 shadow-soft hover:text-coral-accent"
        >
          <Heart size={15} className={wishlisted ? "fill-coral-accent text-coral-accent" : ""} />
        </button>
      </Link>

      <div className="flex flex-1 flex-col p-4">
        <Link to={`/courses/${course.slug}`}>
          <h3 className="mb-2 line-clamp-2 text-[15px] font-bold leading-snug text-ink-900 hover:text-brand-600">
            {course.title}
          </h3>
        </Link>

        {instructor && (
          <div className="mb-3 flex items-center gap-2">
            <img src={instructor.avatar} alt={instructor.name} className="h-5 w-5 rounded-full object-cover" />
            <span className="text-xs font-medium text-ink-500">{instructor.name}</span>
          </div>
        )}

        <div className="mb-3 flex items-center gap-3 text-xs text-ink-500">
          <Rating value={course.rating} size={12} />
          <span className="flex items-center gap-1"><Users size={12} /> {formatCount(course.studentsCount)}</span>
          <span className="flex items-center gap-1"><Clock size={12} /> {course.duration}</span>
        </div>

        <div className="mt-auto flex items-center justify-between pt-3 border-t border-ink-300/15">
          <div className="flex items-baseline gap-2">
            <span className="text-base font-extrabold text-ink-900">{formatPrice(course.price)}</span>
            {course.originalPrice && (
              <span className="text-xs text-ink-400 line-through">{formatPrice(course.originalPrice)}</span>
            )}
          </div>
          <Link to={`/courses/${course.slug}`} className="rounded-lg bg-brand-50 px-3 py-1.5 text-xs font-bold text-brand-700 hover:bg-brand-100">
            Enroll
          </Link>
        </div>
      </div>
    </Card>
  )
}
