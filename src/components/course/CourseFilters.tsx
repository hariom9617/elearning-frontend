import { categories } from "@/data"
import { Select } from "@/components/ui"

export interface CourseFilterState {
  category: string
  level: string
  price: string
  rating: string
  sort: string
}

export function CourseFilters({ filters, onChange }: { filters: CourseFilterState; onChange: (next: Partial<CourseFilterState>) => void }) {
  return (
    <div className="space-y-5 rounded-2xl border border-ink-300/20 bg-white p-5">
      <h3 className="font-bold text-ink-900">Filters</h3>

      <Select label="Category" value={filters.category} onChange={(e) => onChange({ category: e.target.value })}>
        <option value="all">All Categories</option>
        {categories.map((c) => (
          <option key={c.id} value={c.name}>{c.name}</option>
        ))}
      </Select>

      <Select label="Level" value={filters.level} onChange={(e) => onChange({ level: e.target.value })}>
        <option value="all">All Levels</option>
        <option value="Beginner">Beginner</option>
        <option value="Intermediate">Intermediate</option>
        <option value="Advanced">Advanced</option>
      </Select>

      <Select label="Price" value={filters.price} onChange={(e) => onChange({ price: e.target.value })}>
        <option value="all">Any Price</option>
        <option value="under-2000">Under ₹2,000</option>
        <option value="2000-3000">₹2,000 – ₹3,000</option>
        <option value="above-3000">Above ₹3,000</option>
      </Select>

      <Select label="Rating" value={filters.rating} onChange={(e) => onChange({ rating: e.target.value })}>
        <option value="all">Any Rating</option>
        <option value="4.5">4.5 & up</option>
        <option value="4.0">4.0 & up</option>
        <option value="3.5">3.5 & up</option>
      </Select>
    </div>
  )
}
