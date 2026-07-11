import type { ReactNode } from "react"
import { Card } from "@/components/ui"
import { cn } from "@/utils/cn"

export function StatCard({
  icon,
  label,
  value,
  trend,
  tone = "brand",
}: {
  icon: ReactNode
  label: string
  value: string
  trend?: string
  tone?: "brand" | "amber" | "green" | "coral"
}) {
  const toneClasses = {
    brand: "bg-brand-100 text-brand-600",
    amber: "bg-amber-50 text-amber-accent",
    green: "bg-emerald-50 text-emerald-600",
    coral: "bg-orange-50 text-coral-accent",
  }

  return (
    <Card className="p-5">
      <div className="flex items-center justify-between">
        <span className={cn("flex h-11 w-11 items-center justify-center rounded-xl", toneClasses[tone])}>{icon}</span>
        {trend && <span className="text-xs font-semibold text-emerald-600">{trend}</span>}
      </div>
      <p className="mt-4 text-2xl font-extrabold text-ink-900">{value}</p>
      <p className="text-sm text-ink-500">{label}</p>
    </Card>
  )
}
