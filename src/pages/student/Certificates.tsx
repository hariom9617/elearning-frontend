import { Award, Download, Share2 } from "lucide-react"
import { courses, currentUser } from "@/data"
import { Button, Card } from "@/components/ui"
import { EmptyState } from "@/components/common/EmptyState"
import { formatDate } from "@/utils/format"

const earned = courses.slice(0, Math.max(currentUser.certificatesCount, 1))

export function Certificates() {
  if (currentUser.certificatesCount === 0) {
    return <EmptyState icon={<Award size={22} />} title="No certificates yet" description="Complete a course to earn your first certificate." />
  }

  return (
    <div>
      <h2 className="mb-1 text-lg font-bold text-ink-900">Your Certificates</h2>
      <p className="mb-6 text-sm text-ink-500">Verified certificates you've earned on Skillbridge.</p>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        {earned.map((course) => (
          <Card key={course.id} className="overflow-hidden">
            <div className="relative flex h-36 items-center justify-center bg-brand-700 p-5">
              <Award size={40} className="text-amber-accent" />
              <span className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(255,255,255,0.15),transparent_50%)]" />
            </div>
            <div className="p-5">
              <p className="text-xs font-semibold uppercase tracking-wide text-brand-600">Certificate of Completion</p>
              <h3 className="mt-1 font-bold text-ink-900">{course.title}</h3>
              <p className="mt-1 text-sm text-ink-500">Issued {formatDate(course.updatedAt)}</p>
              <div className="mt-4 flex gap-2">
                <Button size="sm" variant="secondary" fullWidth icon={<Download size={14} />}>Download</Button>
                <Button size="sm" variant="secondary" fullWidth icon={<Share2 size={14} />}>Share</Button>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  )
}
