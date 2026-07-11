import * as Icons from "lucide-react"
import type { LucideIcon } from "lucide-react"
import type { Category } from "@/types"
import { Card } from "@/components/ui"

export function CategoryCard({ category }: { category: Category }) {
  const Icon = (Icons[category.icon as keyof typeof Icons] as LucideIcon) ?? Icons.BookOpen

  return (
    <Card hoverable className="flex cursor-pointer flex-col items-start gap-4 p-5">
      <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-100 text-brand-600">
        <Icon size={22} />
      </span>
      <div>
        <h3 className="font-bold text-ink-900">{category.name}</h3>
        <p className="text-sm text-ink-500">{category.coursesCount} courses</p>
      </div>
    </Card>
  )
}
