import { useState } from "react"
import { useNavigate, useParams } from "react-router-dom"
import { Plus, X } from "lucide-react"
import { categories, getCourseById, instructors } from "@/data"
import { Button, Card, Input, Select } from "@/components/ui"
import { FileUpload } from "@/components/admin/FileUpload"

export function AddEditCourse() {
  const { id } = useParams()
  const navigate = useNavigate()
  const existing = id ? getCourseById(id) : undefined
  const isEdit = Boolean(existing)

  const [tags, setTags] = useState<string[]>(existing ? [existing.level, existing.category] : [])
  const [tagInput, setTagInput] = useState("")

  function addTag() {
    const value = tagInput.trim()
    if (value && !tags.includes(value)) setTags((t) => [...t, value])
    setTagInput("")
  }

  return (
    <form
      className="max-w-4xl space-y-6"
      onSubmit={(e) => {
        e.preventDefault()
        navigate("/admin/courses")
      }}
    >
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-extrabold text-ink-900">{isEdit ? "Edit Course" : "Add New Course"}</h1>
          <p className="text-sm text-ink-500">{isEdit ? "Update the details for this course." : "Fill in the details to publish a new course."}</p>
        </div>
      </div>

      <Card className="p-6">
        <h2 className="mb-4 font-bold text-ink-900">Basic Information</h2>
        <div className="space-y-4">
          <Input label="Course Title" defaultValue={existing?.title} placeholder="e.g. The Complete React Developer Course" required />
          <label className="block">
            <span className="mb-1.5 block text-sm font-medium text-ink-700">Course Overview</span>
            <textarea
              defaultValue={existing?.overview}
              rows={4}
              placeholder="Describe what students will achieve in this course"
              className="w-full rounded-xl border border-ink-300/50 bg-white px-4 py-2.5 text-sm outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
            />
          </label>
        </div>
      </Card>

      <Card className="p-6">
        <h2 className="mb-4 font-bold text-ink-900">Course Details</h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Select label="Category" defaultValue={existing?.category}>
            {categories.map((c) => (
              <option key={c.id} value={c.name}>{c.name}</option>
            ))}
          </Select>
          <Select label="Instructor" defaultValue={existing?.instructorId}>
            {instructors.map((i) => (
              <option key={i.id} value={i.id}>{i.name}</option>
            ))}
          </Select>
          <Select label="Course Level" defaultValue={existing?.level}>
            <option value="Beginner">Beginner</option>
            <option value="Intermediate">Intermediate</option>
            <option value="Advanced">Advanced</option>
          </Select>
          <Input label="Duration" defaultValue={existing?.duration} placeholder="e.g. 18h 30m" />
          <Input label="Price (₹)" type="number" defaultValue={existing?.price} placeholder="1999" />
          <Input label="Original Price (₹)" type="number" defaultValue={existing?.originalPrice} placeholder="3999" />
        </div>
      </Card>

      <Card className="p-6">
        <h2 className="mb-4 font-bold text-ink-900">Media</h2>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <FileUpload label="Thumbnail Upload" initialPreview={existing?.thumbnail} />
          <FileUpload label="Banner Upload" initialPreview={existing?.banner} aspect="banner" />
        </div>
      </Card>

      <Card className="p-6">
        <h2 className="mb-4 font-bold text-ink-900">Tags</h2>
        <div className="mb-3 flex flex-wrap gap-2">
          {tags.map((tag) => (
            <span key={tag} className="flex items-center gap-1.5 rounded-full bg-brand-100 px-3 py-1.5 text-xs font-semibold text-brand-700">
              {tag}
              <button type="button" onClick={() => setTags((t) => t.filter((x) => x !== tag))}>
                <X size={12} />
              </button>
            </span>
          ))}
        </div>
        <div className="flex gap-2">
          <Input
            value={tagInput}
            onChange={(e) => setTagInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault()
                addTag()
              }
            }}
            placeholder="Add a tag and press Enter"
            className="flex-1"
          />
          <Button type="button" variant="secondary" icon={<Plus size={16} />} onClick={addTag}>Add</Button>
        </div>
      </Card>

      <div className="flex justify-end gap-3">
        <Button type="button" variant="secondary" onClick={() => navigate("/admin/courses")}>Cancel</Button>
        <Button type="submit">{isEdit ? "Save Changes" : "Publish Course"}</Button>
      </div>
    </form>
  )
}
