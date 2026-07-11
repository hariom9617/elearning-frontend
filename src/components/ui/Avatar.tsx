import { cn } from "@/utils/cn"

const sizeMap = { xs: "h-6 w-6", sm: "h-8 w-8", md: "h-10 w-10", lg: "h-14 w-14", xl: "h-20 w-20" }

export function Avatar({
  src,
  alt,
  size = "md",
  ring,
  className,
}: {
  src: string
  alt: string
  size?: keyof typeof sizeMap
  ring?: boolean
  className?: string
}) {
  return (
    <img
      src={src}
      alt={alt}
      className={cn(
        "rounded-full object-cover shrink-0",
        sizeMap[size],
        ring && "ring-2 ring-white shadow-soft",
        className
      )}
    />
  )
}
