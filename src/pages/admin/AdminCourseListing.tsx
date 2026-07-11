import { useMemo, useState } from "react"
import { Link } from "react-router-dom"
import { Edit2, Eye, MoreVertical, Plus, Search, Trash2 } from "lucide-react"
import { courses as allCourses, getInstructorById } from "@/data"
import { Badge, Button, Input, Modal, Select } from "@/components/ui"
import { Dropdown, DropdownItem } from "@/components/ui/Dropdown"
import { Rating } from "@/components/ui"
import { formatPrice } from "@/utils/format"
import { useDisclosure } from "@/hooks/useDisclosure"

const statusTone = { Published: "green", Draft: "gray", Pending: "amber" } as const

export function AdminCourseListing() {
  const [courses, setCourses] = useState(allCourses)
  const [query, setQuery] = useState("")
  const [category, setCategory] = useState("all")
  const [sort, setSort] = useState("newest")
  const { isOpen, open, close } = useDisclosure(false)
  const [pendingDeleteId, setPendingDeleteId] = useState<string | null>(null)

  const categories = useMemo(() => Array.from(new Set(allCourses.map((c) => c.category))), [])

  const filtered = useMemo(() => {
    let result = courses.filter((c) => c.title.toLowerCase().includes(query.toLowerCase()))
    if (category !== "all") result = result.filter((c) => c.category === category)
    if (sort === "price-low") result = [...result].sort((a, b) => a.price - b.price)
    if (sort === "price-high") result = [...result].sort((a, b) => b.price - a.price)
    if (sort === "rating") result = [...result].sort((a, b) => b.rating - a.rating)
    return result
  }, [courses, query, category, sort])

  function confirmDelete(id: string) {
    setPendingDeleteId(id)
    open()
  }

  function handleDelete() {
    setCourses((prev) => prev.filter((c) => c.id !== pendingDeleteId))
    close()
  }

  return (
    <div>
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-xl font-extrabold text-ink-900">Courses</h1>
          <p className="text-sm text-ink-500">{filtered.length} total courses</p>
        </div>
        <Link to="/admin/courses/new">
          <Button icon={<Plus size={16} />}>Add Course</Button>
        </Link>
      </div>

      <div className="mb-5 flex flex-col gap-3 sm:flex-row">
        <div className="flex-1">
          <Input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search courses" icon={<Search size={16} />} />
        </div>
        <Select value={category} onChange={(e) => setCategory(e.target.value)} className="sm:w-52">
          <option value="all">All Categories</option>
          {categories.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </Select>
        <Select value={sort} onChange={(e) => setSort(e.target.value)} className="sm:w-52">
          <option value="newest">Sort: Newest</option>
          <option value="rating">Highest Rated</option>
          <option value="price-low">Price: Low to High</option>
          <option value="price-high">Price: High to Low</option>
        </Select>
      </div>

      <div className="overflow-x-auto rounded-2xl border border-ink-300/20 bg-white">
        <table className="w-full min-w-[860px] text-left text-sm">
          <thead>
            <tr className="border-b border-ink-300/15 text-xs uppercase tracking-wide text-ink-400">
              <th className="px-5 py-3.5 font-semibold">Course</th>
              <th className="px-5 py-3.5 font-semibold">Instructor</th>
              <th className="px-5 py-3.5 font-semibold">Category</th>
              <th className="px-5 py-3.5 font-semibold">Rating</th>
              <th className="px-5 py-3.5 font-semibold">Price</th>
              <th className="px-5 py-3.5 font-semibold">Status</th>
              <th className="px-5 py-3.5 font-semibold text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-ink-300/10">
            {filtered.map((course) => {
              const instructor = getInstructorById(course.instructorId)
              return (
                <tr key={course.id} className="hover:bg-surface-alt/60">
                  <td className="px-5 py-3.5">
                    <div className="flex items-center gap-3">
                      <img src={course.thumbnail} alt={course.title} className="h-11 w-16 shrink-0 rounded-lg object-cover" />
                      <span className="max-w-[220px] truncate font-semibold text-ink-900">{course.title}</span>
                    </div>
                  </td>
                  <td className="px-5 py-3.5 text-ink-600">{instructor?.name}</td>
                  <td className="px-5 py-3.5 text-ink-600">{course.category}</td>
                  <td className="px-5 py-3.5"><Rating value={course.rating} size={12} /></td>
                  <td className="px-5 py-3.5 font-semibold text-ink-800">{formatPrice(course.price)}</td>
                  <td className="px-5 py-3.5"><Badge tone={statusTone[course.status]}>{course.status}</Badge></td>
                  <td className="px-5 py-3.5">
                    <div className="flex justify-end">
                      <Dropdown trigger={<button className="rounded-lg p-1.5 text-ink-500 hover:bg-surface-alt"><MoreVertical size={16} /></button>}>
                        <Link to={`/courses/${course.slug}`}><DropdownItem><Eye size={14} /> View</DropdownItem></Link>
                        <Link to={`/admin/courses/${course.id}/edit`}><DropdownItem><Edit2 size={14} /> Edit</DropdownItem></Link>
                        <DropdownItem danger onClick={() => confirmDelete(course.id)}><Trash2 size={14} /> Delete</DropdownItem>
                      </Dropdown>
                    </div>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>

      <Modal isOpen={isOpen} onClose={close} title="Delete this course?" size="sm">
        <p className="text-sm text-ink-600">This will permanently remove the course and all its enrollment data. This action cannot be undone.</p>
        <div className="mt-6 flex justify-end gap-3">
          <Button variant="secondary" onClick={close}>Cancel</Button>
          <Button variant="danger" onClick={handleDelete}>Delete Course</Button>
        </div>
      </Modal>
    </div>
  )
}
