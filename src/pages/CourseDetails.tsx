import { useParams, Link, Navigate } from "react-router-dom"
import { BadgeCheck, Clock, Heart, PlayCircle, Share2, Signal, Users } from "lucide-react"
import { getCourseBySlug, getInstructorById, getRelatedCourses } from "@/data"
import { Badge, Button, Card, Rating } from "@/components/ui"
import { Accordion } from "@/components/ui"
import { CourseCard } from "@/components/course/CourseCard"
import { formatDate, formatPrice } from "@/utils/format"

export function CourseDetails() {
  const { slug } = useParams()
  const course = slug ? getCourseBySlug(slug) : undefined

  if (!course) return <Navigate to="/courses" replace />

  const instructor = getInstructorById(course.instructorId)
  const related = getRelatedCourses(course)

  return (
    <div className="bg-surface pb-20">
      <div className="bg-ink-900">
        <div className="container-page grid gap-8 py-12 lg:grid-cols-[1fr_360px]">
          <div className="text-white">
            <div className="mb-3 flex items-center gap-2">
              <Badge tone="brand">{course.category}</Badge>
              {course.bestseller && <Badge tone="amber">Bestseller</Badge>}
            </div>
            <h1 className="text-2xl font-extrabold leading-snug sm:text-3xl">{course.title}</h1>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink-300">{course.overview}</p>

            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-ink-300">
              <Rating value={course.rating} size={14} />
              <span>({course.reviewsCount.toLocaleString()} ratings)</span>
              <span className="flex items-center gap-1.5"><Users size={14} /> {course.studentsCount.toLocaleString()} students</span>
              <span className="flex items-center gap-1.5"><Signal size={14} /> {course.level}</span>
            </div>

            {instructor && (
              <div className="mt-5 flex items-center gap-3">
                <img src={instructor.avatar} alt={instructor.name} className="h-10 w-10 rounded-full object-cover" />
                <div>
                  <p className="text-sm text-ink-300">Created by</p>
                  <p className="text-sm font-semibold text-white">{instructor.name}</p>
                </div>
              </div>
            )}
          </div>
          <div className="hidden lg:block" />
        </div>
      </div>

      <div className="container-page -mt-32 grid gap-8 lg:grid-cols-[1fr_360px]">
        <div className="space-y-10">
          <Card className="overflow-hidden p-0 lg:hidden">
            <img src={course.banner} alt={course.title} className="h-56 w-full object-cover" />
          </Card>

          <Card className="p-6">
            <h2 className="mb-4 text-lg font-bold text-ink-900">What You'll Learn</h2>
            <div className="grid grid-cols-1 gap-x-6 gap-y-3 sm:grid-cols-2">
              {course.outcomes.map((outcome) => (
                <div key={outcome} className="flex items-start gap-2.5 text-sm text-ink-700">
                  <BadgeCheck size={17} className="mt-0.5 shrink-0 text-brand-600" />
                  {outcome}
                </div>
              ))}
            </div>
          </Card>

          <div>
            <h2 className="mb-4 text-lg font-bold text-ink-900">Course Curriculum</h2>
            <p className="mb-4 text-sm text-ink-500">{course.curriculum.length} sections • {course.lecturesCount} lectures • {course.duration}</p>
            <Accordion
              defaultOpenId={course.curriculum[0]?.id}
              items={course.curriculum.map((section) => ({
                id: section.id,
                title: (
                  <span className="flex items-center justify-between gap-4">
                    <span>{section.title}</span>
                    <span className="text-xs font-normal text-ink-400">{section.lectures.length} lectures</span>
                  </span>
                ),
                content: (
                  <ul className="space-y-2.5">
                    {section.lectures.map((lecture) => (
                      <li key={lecture.id} className="flex items-center justify-between gap-4 text-ink-700">
                        <span className="flex items-center gap-2.5">
                          <PlayCircle size={15} className="shrink-0 text-ink-400" />
                          {lecture.title}
                          {lecture.preview && <Badge tone="green" className="ml-1">Preview</Badge>}
                        </span>
                        <span className="shrink-0 text-xs text-ink-400">{lecture.duration}</span>
                      </li>
                    ))}
                  </ul>
                ),
              }))}
            />
          </div>

          {instructor && (
            <Card className="flex flex-col gap-5 p-6 sm:flex-row">
              <img src={instructor.avatar} alt={instructor.name} className="h-20 w-20 shrink-0 rounded-full object-cover" />
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-brand-600">Instructor</p>
                <h3 className="mt-1 text-lg font-bold text-ink-900">{instructor.name}</h3>
                <p className="text-sm text-ink-500">{instructor.designation}</p>
                <div className="mt-3 flex flex-wrap items-center gap-4 text-xs text-ink-500">
                  <Rating value={instructor.rating} size={13} />
                  <span>{instructor.studentsCount.toLocaleString()} students</span>
                  <span>{instructor.coursesCount} courses</span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-ink-600">{instructor.bio}</p>
              </div>
            </Card>
          )}

          <div>
            <h2 className="mb-4 text-lg font-bold text-ink-900">Student Reviews</h2>
            <div className="space-y-4">
              {course.reviews.map((review) => (
                <Card key={review.id} className="p-5">
                  <div className="flex items-start gap-3">
                    <img src={review.avatar} alt={review.studentName} className="h-10 w-10 rounded-full object-cover" />
                    <div className="flex-1">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <p className="font-semibold text-ink-900">{review.studentName}</p>
                        <span className="text-xs text-ink-400">{formatDate(review.date)}</span>
                      </div>
                      <Rating value={review.rating} showValue={false} size={13} className="mt-1" />
                      <p className="mt-2 text-sm leading-relaxed text-ink-600">{review.comment}</p>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>

          {related.length > 0 && (
            <div>
              <h2 className="mb-4 text-lg font-bold text-ink-900">Related Courses</h2>
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                {related.map((c) => (
                  <CourseCard key={c.id} course={c} />
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="lg:sticky lg:top-24 lg:self-start">
          <Card className="overflow-hidden">
            <img src={course.banner} alt={course.title} className="hidden h-44 w-full object-cover lg:block" />
            <div className="p-6">
              <div className="flex items-baseline gap-2">
                <span className="text-2xl font-extrabold text-ink-900">{formatPrice(course.price)}</span>
                {course.originalPrice && <span className="text-sm text-ink-400 line-through">{formatPrice(course.originalPrice)}</span>}
              </div>
              <Button fullWidth size="lg" className="mt-5">Enroll Now</Button>
              <div className="mt-3 flex gap-2">
                <Button variant="secondary" fullWidth icon={<Heart size={15} />}>Wishlist</Button>
                <Button variant="secondary" fullWidth icon={<Share2 size={15} />}>Share</Button>
              </div>

              <div className="mt-6 space-y-3 border-t border-ink-300/15 pt-5 text-sm text-ink-600">
                <p className="font-semibold text-ink-900">This course includes:</p>
                {course.includes.map((item) => (
                  <div key={item} className="flex items-center gap-2.5">
                    <Clock size={14} className="shrink-0 text-ink-400" />
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </Card>
          <Link to="/courses" className="mt-4 block text-center text-sm font-semibold text-brand-600 hover:underline">
            ← Back to all courses
          </Link>
        </div>
      </div>
    </div>
  )
}
