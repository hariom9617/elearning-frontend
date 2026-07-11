import { faqs } from "@/data"
import { Accordion } from "@/components/ui"

export function FAQSection() {
  return (
    <section className="bg-surface-alt py-20">
      <div className="container-page max-w-3xl">
        <div className="mb-10 text-center">
          <p className="mb-2 text-sm font-bold uppercase tracking-wide text-brand-600">Questions</p>
          <h2 className="text-2xl font-extrabold text-ink-900 sm:text-3xl">Frequently asked questions</h2>
        </div>
        <Accordion items={faqs.map((f) => ({ id: f.id, title: f.question, content: f.answer }))} defaultOpenId={faqs[0].id} />
      </div>
    </section>
  )
}
