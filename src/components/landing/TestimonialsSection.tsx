import { testimonials } from "@/data"
import { TestimonialCard } from "@/components/course/TestimonialCard"
import { SectionHeading } from "./SectionHeading"

export function TestimonialsSection() {
  return (
    <section className="bg-white py-20">
      <div className="container-page">
        <SectionHeading eyebrow="Student stories" title="What our learners say" description="Real outcomes from people who finished what they started." />
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((t) => (
            <TestimonialCard key={t.id} testimonial={t} />
          ))}
        </div>
      </div>
    </section>
  )
}
