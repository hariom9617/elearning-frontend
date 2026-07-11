import { Quote } from "lucide-react"
import type { Testimonial } from "@/types"
import { Card, Rating } from "@/components/ui"

export function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
  return (
    <Card className="flex h-full flex-col p-6">
      <Quote size={28} className="mb-3 text-brand-200" />
      <p className="flex-1 text-sm leading-relaxed text-ink-700">{testimonial.quote}</p>
      <div className="mt-5 flex items-center gap-3 border-t border-ink-300/15 pt-4">
        <img src={testimonial.avatar} alt={testimonial.name} className="h-11 w-11 rounded-full object-cover" />
        <div className="flex-1">
          <p className="text-sm font-bold text-ink-900">{testimonial.name}</p>
          <p className="text-xs text-ink-500">{testimonial.role}</p>
        </div>
        <Rating value={testimonial.rating} showValue={false} size={13} />
      </div>
    </Card>
  )
}
