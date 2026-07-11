import type { ReactNode } from "react"
import { cn } from "@/utils/cn"

type Tone = "brand" | "amber" | "green" | "red" | "gray" | "coral"

const toneClasses: Record<Tone, string> = {
  brand: "bg-brand-100 text-brand-700",
  amber: "bg-amber-50 text-amber-700",
  green: "bg-emerald-50 text-emerald-700",
  red: "bg-red-50 text-red-700",
  gray: "bg-surface-alt text-ink-500",
  coral: "bg-orange-50 text-coral-accent",
}

export function Badge({ children, tone = "brand", className }: { children: ReactNode; tone?: Tone; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold",
        toneClasses[tone],
        className
      )}
    >
      {children}
    </span>
  )
}
