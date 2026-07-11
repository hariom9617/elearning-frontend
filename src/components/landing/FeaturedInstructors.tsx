import { instructors } from "@/data"
import { InstructorCard } from "@/components/course/InstructorCard"
import { SectionHeading } from "./SectionHeading"

export function FeaturedInstructors() {
  return (
    <section className="bg-surface-alt py-20">
      <div className="container-page">
        <SectionHeading eyebrow="Meet the teachers" title="Featured Instructors" description="Learn directly from people doing the work today." />
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {instructors.slice(0, 4).map((instructor) => (
            <InstructorCard key={instructor.id} instructor={instructor} />
          ))}
        </div>
      </div>
    </section>
  )
}
