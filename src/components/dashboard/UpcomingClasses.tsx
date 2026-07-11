import { Calendar, Video } from "lucide-react"
import { Card, Button } from "@/components/ui"

const classes = [
  { id: 1, title: "Live Q&A: React Performance", instructor: "Elena Marsh", date: "Today", time: "6:00 PM" },
  { id: 2, title: "Workshop: Portfolio Reviews", instructor: "Priya Nair", date: "Tomorrow", time: "4:30 PM" },
  { id: 3, title: "Live Coding: API Auth", instructor: "James Whitfield", date: "Fri, Jul 17", time: "7:00 PM" },
]

export function UpcomingClasses() {
  return (
    <Card className="p-5">
      <h3 className="mb-4 font-bold text-ink-900">Upcoming Classes</h3>
      <div className="space-y-3">
        {classes.map((c) => (
          <div key={c.id} className="flex items-center gap-4 rounded-xl border border-ink-300/15 p-3">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-100 text-brand-600">
              <Video size={18} />
            </span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold text-ink-900">{c.title}</p>
              <p className="text-xs text-ink-500">with {c.instructor}</p>
            </div>
            <div className="shrink-0 text-right">
              <p className="flex items-center gap-1 text-xs font-semibold text-ink-700"><Calendar size={12} /> {c.date}</p>
              <p className="text-xs text-ink-400">{c.time}</p>
            </div>
          </div>
        ))}
      </div>
      <Button variant="ghost" fullWidth className="mt-4">View Full Schedule</Button>
    </Card>
  )
}
