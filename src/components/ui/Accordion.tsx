import { type ReactNode, useState } from "react"
import { ChevronDown } from "lucide-react"
import { cn } from "@/utils/cn"

interface AccordionItemData {
  id: string
  title: ReactNode
  content: ReactNode
}

export function Accordion({ items, defaultOpenId }: { items: AccordionItemData[]; defaultOpenId?: string }) {
  const [openId, setOpenId] = useState<string | undefined>(defaultOpenId)

  return (
    <div className="divide-y divide-ink-300/20 rounded-2xl border border-ink-300/20 bg-white">
      {items.map((item) => {
        const isOpen = openId === item.id
        return (
          <div key={item.id}>
            <button
              onClick={() => setOpenId(isOpen ? undefined : item.id)}
              className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
            >
              <span className="font-semibold text-ink-800">{item.title}</span>
              <ChevronDown size={18} className={cn("shrink-0 text-ink-500 transition-transform duration-200", isOpen && "rotate-180 text-brand-600")} />
            </button>
            <div className={cn("grid transition-all duration-300", isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0")}>
              <div className="overflow-hidden">
                <div className="px-5 pb-4 text-sm leading-relaxed text-ink-500">{item.content}</div>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
