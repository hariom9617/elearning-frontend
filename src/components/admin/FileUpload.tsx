import { type ChangeEvent, useRef, useState } from "react"
import { ImagePlus, X } from "lucide-react"

export function FileUpload({ label, initialPreview, aspect = "video" }: { label: string; initialPreview?: string; aspect?: "video" | "banner" }) {
  const [preview, setPreview] = useState<string | undefined>(initialPreview)
  const inputRef = useRef<HTMLInputElement>(null)

  function handleChange(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (!file) return
    setPreview(URL.createObjectURL(file))
  }

  return (
    <div>
      <span className="mb-1.5 block text-sm font-medium text-ink-700">{label}</span>
      <div
        onClick={() => inputRef.current?.click()}
        className={`relative flex cursor-pointer items-center justify-center overflow-hidden rounded-xl border-2 border-dashed border-ink-300/50 bg-surface-alt hover:border-brand-400 ${
          aspect === "banner" ? "h-40" : "h-36"
        }`}
      >
        {preview ? (
          <>
            <img src={preview} alt="" className="h-full w-full object-cover" />
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation()
                setPreview(undefined)
              }}
              className="absolute right-2 top-2 flex h-7 w-7 items-center justify-center rounded-full bg-ink-900/70 text-white"
            >
              <X size={14} />
            </button>
          </>
        ) : (
          <div className="flex flex-col items-center gap-2 text-ink-400">
            <ImagePlus size={22} />
            <span className="text-xs font-medium">Click to upload image</span>
          </div>
        )}
        <input ref={inputRef} type="file" accept="image/*" className="hidden" onChange={handleChange} />
      </div>
    </div>
  )
}
