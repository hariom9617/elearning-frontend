import { Sparkles } from "lucide-react"
import { Button } from "@/components/ui"

export function WelcomeBanner({ name }: { name: string }) {
  return (
    <div className="relative overflow-hidden rounded-2xl bg-brand-700 p-6 sm:p-8">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_85%_20%,rgba(245,165,36,0.3),transparent_45%)]" />
      <div className="relative flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-center">
        <div>
          <p className="flex items-center gap-2 text-sm font-semibold text-brand-100">
            <Sparkles size={16} /> Welcome back
          </p>
          <h2 className="mt-1.5 text-xl font-extrabold text-white sm:text-2xl">Good to see you, {name.split(" ")[0]}!</h2>
          <p className="mt-1.5 max-w-md text-sm text-brand-100">You're 68% through your weekly learning goal. Keep the streak going.</p>
        </div>
        <Button variant="secondary" className="bg-white text-brand-700 hover:bg-brand-50 shrink-0">Resume Learning</Button>
      </div>
    </div>
  )
}
