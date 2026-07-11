import { Calendar, Video } from "lucide-react"
import { Button, Card } from "@/components/ui"

const classes = [
  { id: 1, title: "Live Q&A: React Performance", instructor: "Elena Marsh", date: "Today", time: "6:00 PM – 7:00 PM", course: "The Complete React Developer Course" },
  { id: 2, title: "Workshop: Portfolio Reviews", instructor: "Priya Nair", date: "Tomorrow", time: "4:30 PM – 5:30 PM", course: "UI/UX Design Masterclass" },
  { id: 3, title: "Live Coding: API Auth", instructor: "James Whitfield", date: "Fri, Jul 17", time: "7:00 PM – 8:15 PM", course: "Complete Node.js and Express API" },
  { id: 4, title: "AMA: Breaking into Cloud", instructor: "Sofia Ricci", date: "Mon, Jul 20", time: "5:00 PM – 6:00 PM", course: "AWS Certified Solutions Architect" },
]

export function Schedule() {
  return (
    <div>
      <h2 className="mb-1 text-lg font-bold text-ink-900">Upcoming Classes</h2>
      <p className="mb-6 text-sm text-ink-500">Live sessions from courses you're enrolled in.</p>

      <div className="space-y-4">
        {classes.map((c) => (
          <Card key={c.id} className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-100 text-brand-600">
              <Video size={20} />
            </span>
            <div className="flex-1">
              <p className="font-bold text-ink-900">{c.title}</p>
              <p className="text-sm text-ink-500">{c.course} • with {c.instructor}</p>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-right">
                <p className="flex items-center justify-end gap-1.5 text-sm font-semibold text-ink-800"><Calendar size={14} /> {c.date}</p>
                <p className="text-xs text-ink-400">{c.time}</p>
              </div>
              <Button size="sm">Join</Button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  )
}
