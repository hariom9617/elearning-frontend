import { Award, BookOpen, Clock, Flame } from "lucide-react"
import { currentUser, courses } from "@/data"
import { StatCard } from "@/components/common/StatCard"
import { WelcomeBanner } from "@/components/dashboard/WelcomeBanner"
import { ContinueLearning } from "@/components/dashboard/ContinueLearning"
import { UpcomingClasses } from "@/components/dashboard/UpcomingClasses"
import { RecentActivity } from "@/components/dashboard/RecentActivity"

export function DashboardOverview() {
  const enrolledCourses = courses.filter((c) => currentUser.enrolledCourseIds.includes(c.id))
  const displayCourses = enrolledCourses.length > 0 ? enrolledCourses : courses.slice(0, 3)

  return (
    <div className="space-y-6">
      <WelcomeBanner name={currentUser.name} />

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatCard icon={<BookOpen size={20} />} label="Enrolled Courses" value={`${displayCourses.length}`} tone="brand" />
        <StatCard icon={<Award size={20} />} label="Certificates Earned" value={`${currentUser.certificatesCount}`} tone="amber" trend="+1 this month" />
        <StatCard icon={<Clock size={20} />} label="Hours Learned" value="47h" tone="green" trend="+6h this week" />
        <StatCard icon={<Flame size={20} />} label="Day Streak" value="12" tone="coral" />
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-6">
          <ContinueLearning courses={displayCourses} />
          <RecentActivity />
        </div>
        <UpcomingClasses />
      </div>
    </div>
  )
}
