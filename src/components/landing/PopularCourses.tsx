import { courses } from "@/data"
import { CourseCard } from "@/components/course/CourseCard"
import { SectionHeading } from "./SectionHeading"

export function PopularCourses() {
  const popular = courses.filter((c) => c.status === "Published").slice(0, 8)

  return (
    <section className="bg-surface py-20">
      <div className="container-page">
        <SectionHeading
          eyebrow="Handpicked for you"
          title="Popular Courses"
          description="The courses our learners are enrolling in most this month."
          linkTo="/courses"
        />
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {popular.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>
      </div>
    </section>
  )
}
