import { type ButtonHTMLAttributes, type ReactNode, forwardRef } from "react"
import { cn } from "@/utils/cn"

type Variant = "primary" | "secondary" | "outline" | "ghost" | "danger"
type Size = "sm" | "md" | "lg" | "icon"

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant
  size?: Size
  icon?: ReactNode
  iconPosition?: "left" | "right"
  fullWidth?: boolean
}

const variantClasses: Record<Variant, string> = {
  primary:
    "bg-brand-600 text-white hover:bg-brand-700 shadow-soft hover:shadow-card active:bg-brand-800",
  secondary:
    "bg-surface-alt text-ink-800 hover:bg-brand-100 border border-ink-300/40",
  outline:
    "border border-brand-600 text-brand-600 hover:bg-brand-50",
  ghost:
    "text-ink-700 hover:bg-surface-alt",
  danger:
    "bg-red-600 text-white hover:bg-red-700",
}

const sizeClasses: Record<Size, string> = {
  sm: "text-sm px-3 py-1.5 gap-1.5",
  md: "text-sm px-4 py-2.5 gap-2",
  lg: "text-base px-6 py-3 gap-2",
  icon: "p-2.5",
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    { className, variant = "primary", size = "md", icon, iconPosition = "left", fullWidth, children, ...props },
    ref
  ) => {
    return (
      <button
        ref={ref}
        className={cn(
          "inline-flex items-center justify-center rounded-xl font-semibold transition-all duration-200 disabled:opacity-50 disabled:pointer-events-none whitespace-nowrap",
          variantClasses[variant],
          sizeClasses[size],
          fullWidth && "w-full",
          className
        )}
        {...props}
      >
        {icon && iconPosition === "left" && icon}
        {children}
        {icon && iconPosition === "right" && icon}
      </button>
    )
  }
)
Button.displayName = "Button"
