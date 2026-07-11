import { type ReactNode, useEffect, useRef } from "react"
import { useDisclosure } from "@/hooks/useDisclosure"
import { cn } from "@/utils/cn"

export function Dropdown({ trigger, children, align = "right" }: { trigger: ReactNode; children: ReactNode; align?: "left" | "right" }) {
  const { isOpen, toggle, close } = useDisclosure(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) close()
    }
    document.addEventListener("mousedown", handleClick)
    return () => document.removeEventListener("mousedown", handleClick)
  }, [close])

  return (
    <div className="relative" ref={ref}>
      <div onClick={toggle}>{trigger}</div>
      {isOpen && (
        <div
          className={cn(
            "absolute top-full z-30 mt-2 min-w-[10rem] rounded-xl border border-ink-300/20 bg-white p-1.5 shadow-lifted",
            align === "right" ? "right-0" : "left-0"
          )}
          onClick={close}
        >
          {children}
        </div>
      )}
    </div>
  )
}

export function DropdownItem({ children, onClick, danger }: { children: ReactNode; onClick?: () => void; danger?: boolean }) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm font-medium hover:bg-surface-alt",
        danger ? "text-red-600" : "text-ink-700"
      )}
    >
      {children}
    </button>
  )
}
