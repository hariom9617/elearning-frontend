import { useState } from "react"
import { Mail, Send } from "lucide-react"
import { Button } from "@/components/ui"

export function Newsletter() {
  const [email, setEmail] = useState("")
  const [submitted, setSubmitted] = useState(false)

  return (
    <section className="bg-brand-700 py-16">
      <div className="container-page">
        <div className="mx-auto flex max-w-2xl flex-col items-center rounded-3xl bg-brand-600 px-8 py-12 text-center shadow-lifted">
          <span className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-white/15 text-white">
            <Mail size={22} />
          </span>
          <h2 className="text-2xl font-extrabold text-white">Get course updates in your inbox</h2>
          <p className="mt-2 max-w-md text-sm text-brand-100">
            New courses, learning tips, and occasional discounts. No spam, unsubscribe anytime.
          </p>

          {submitted ? (
            <p className="mt-6 text-sm font-semibold text-white">You're subscribed. Welcome aboard!</p>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault()
                setSubmitted(true)
              }}
              className="mt-6 flex w-full max-w-sm items-center gap-2 rounded-xl bg-white p-1.5"
            >
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full bg-transparent px-3 py-2 text-sm text-ink-900 outline-none"
              />
              <Button type="submit" size="sm" icon={<Send size={14} />} iconPosition="right">Subscribe</Button>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
