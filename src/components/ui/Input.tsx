import { type InputHTMLAttributes, type ReactNode, type SelectHTMLAttributes, forwardRef } from "react"
import { cn } from "@/utils/cn"

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string
  error?: string
  icon?: ReactNode
  trailing?: ReactNode
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, icon, trailing, className, id, ...props }, ref) => {
    return (
      <label className="block" htmlFor={id}>
        {label && <span className="mb-1.5 block text-sm font-medium text-ink-700">{label}</span>}
        <div className="relative">
          {icon && <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-400">{icon}</span>}
          <input
            ref={ref}
            id={id}
            className={cn(
              "w-full rounded-xl border border-ink-300/50 bg-white px-4 py-2.5 text-sm text-ink-900 placeholder:text-ink-400 outline-none transition-colors focus:border-brand-500 focus:ring-2 focus:ring-brand-100",
              icon && "pl-10",
              trailing && "pr-10",
              error && "border-red-400 focus:border-red-500 focus:ring-red-100",
              className
            )}
            {...props}
          />
          {trailing && <span className="absolute right-3.5 top-1/2 -translate-y-1/2">{trailing}</span>}
        </div>
        {error && <span className="mt-1 block text-xs text-red-600">{error}</span>}
      </label>
    )
  }
)
Input.displayName = "Input"

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label?: string
}

export const Select = forwardRef<HTMLSelectElement, SelectProps>(({ label, className, children, id, ...props }, ref) => {
  return (
    <label className="block" htmlFor={id}>
      {label && <span className="mb-1.5 block text-sm font-medium text-ink-700">{label}</span>}
      <select
        ref={ref}
        id={id}
        className={cn(
          "w-full appearance-none rounded-xl border border-ink-300/50 bg-white px-4 py-2.5 text-sm text-ink-900 outline-none transition-colors focus:border-brand-500 focus:ring-2 focus:ring-brand-100",
          className
        )}
        {...props}
      >
        {children}
      </select>
    </label>
  )
})
Select.displayName = "Select"

export function Checkbox({ label, className, id, ...props }: InputHTMLAttributes<HTMLInputElement> & { label?: ReactNode }) {
  return (
    <label htmlFor={id} className={cn("inline-flex cursor-pointer items-center gap-2 text-sm text-ink-700", className)}>
      <input
        type="checkbox"
        id={id}
        className="h-4 w-4 rounded border-ink-300 text-brand-600 focus:ring-brand-400"
        {...props}
      />
      {label}
    </label>
  )
}
