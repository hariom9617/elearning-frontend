import type { HTMLAttributes } from "react"
import { cn } from "@/utils/cn"

export function Card({ className, hoverable, ...props }: HTMLAttributes<HTMLDivElement> & { hoverable?: boolean }) {
  return (
    <div
      className={cn(
        "rounded-2xl border border-ink-300/20 bg-white shadow-soft",
        hoverable && "transition-all duration-300 hover:-translate-y-1 hover:shadow-lifted",
        className
      )}
      {...props}
    />
  )
}
