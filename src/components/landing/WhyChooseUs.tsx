import { Award, Clock, Laptop, Users2 } from "lucide-react"

const benefits = [
  { icon: Users2, title: "Learn from practitioners", description: "Every instructor works in the field they teach, not just presents about it." },
  { icon: Clock, title: "Learn at your pace", description: "Lifetime access means you can pause, rewind, and revisit any lesson whenever you need." },
  { icon: Award, title: "Recognized certificates", description: "Share verified certificates on LinkedIn the moment you complete a course." },
  { icon: Laptop, title: "Any device, anywhere", description: "Fully responsive courses that work seamlessly across desktop, tablet, and mobile." },
]

export function WhyChooseUs() {
  return (
    <section className="bg-surface-alt py-20">
      <div className="container-page">
        <div className="mb-12 max-w-xl">
          <p className="mb-2 text-sm font-bold uppercase tracking-wide text-brand-600">Why Skillbridge</p>
          <h2 className="text-2xl font-extrabold text-ink-900 sm:text-3xl">Built around how people actually learn</h2>
        </div>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {benefits.map((b) => (
            <div key={b.title} className="rounded-2xl bg-white p-6 shadow-soft">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-600 text-white">
                <b.icon size={22} />
              </span>
              <h3 className="mt-5 font-bold text-ink-900">{b.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-500">{b.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
