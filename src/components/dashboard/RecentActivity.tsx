import { Award, CheckCircle2, MessageSquare, PlayCircle } from "lucide-react"
import { Card } from "@/components/ui"

const activities = [
  { id: 1, icon: CheckCircle2, text: "Completed lecture \"Hooks in Depth – Part 6\"", time: "2 hours ago", tone: "text-emerald-600 bg-emerald-50" },
  { id: 2, icon: Award, text: "Earned certificate for Python for Data Science", time: "Yesterday", tone: "text-amber-accent bg-amber-50" },
  { id: 3, icon: MessageSquare, text: "Instructor replied to your question in Q&A", time: "2 days ago", tone: "text-brand-600 bg-brand-100" },
  { id: 4, icon: PlayCircle, text: "Started course \"Docker & Kubernetes\"", time: "4 days ago", tone: "text-coral-accent bg-orange-50" },
]

export function RecentActivity() {
  return (
    <Card className="p-5">
      <h3 className="mb-4 font-bold text-ink-900">Recent Activity</h3>
      <div className="space-y-4">
        {activities.map((a) => (
          <div key={a.id} className="flex items-start gap-3">
            <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${a.tone}`}>
              <a.icon size={16} />
            </span>
            <div>
              <p className="text-sm text-ink-800">{a.text}</p>
              <p className="text-xs text-ink-400">{a.time}</p>
            </div>
          </div>
        ))}
      </div>
    </Card>
  )
}
