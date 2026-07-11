import { useMemo, useState } from "react"
import { useSearchParams } from "react-router-dom"
import { Search, SlidersHorizontal } from "lucide-react"
import { courses } from "@/data"
import { CourseCard } from "@/components/course/CourseCard"
import { CourseFilters, type CourseFilterState } from "@/components/course/CourseFilters"
import { Button, Input, Pagination, Select } from "@/components/ui"
import { EmptyState } from "@/components/common/EmptyState"
import { useDebounce } from "@/hooks/useDebounce"

const PAGE_SIZE = 8

export function CourseListing() {
  const [searchParams] = useSearchParams()
  const [query, setQuery] = useState(searchParams.get("q") ?? "")
  const debouncedQuery = useDebounce(query, 250)
  const [page, setPage] = useState(1)
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false)
  const [filters, setFilters] = useState<CourseFilterState>({ category: "all", level: "all", price: "all", rating: "all", sort: "relevance" })

  const filtered = useMemo(() => {
    let result = courses.filter((c) => c.status === "Published")

    if (debouncedQuery.trim()) {
      const q = debouncedQuery.toLowerCase()
      result = result.filter((c) => c.title.toLowerCase().includes(q) || c.category.toLowerCase().includes(q))
    }
    if (filters.category !== "all") result = result.filter((c) => c.category === filters.category)
    if (filters.level !== "all") result = result.filter((c) => c.level === filters.level)
    if (filters.rating !== "all") result = result.filter((c) => c.rating >= parseFloat(filters.rating))
    if (filters.price === "under-2000") result = result.filter((c) => c.price < 2000)
    if (filters.price === "2000-3000") result = result.filter((c) => c.price >= 2000 && c.price <= 3000)
    if (filters.price === "above-3000") result = result.filter((c) => c.price > 3000)

    if (filters.sort === "price-low") result = [...result].sort((a, b) => a.price - b.price)
    if (filters.sort === "price-high") result = [...result].sort((a, b) => b.price - a.price)
    if (filters.sort === "rating") result = [...result].sort((a, b) => b.rating - a.rating)
    if (filters.sort === "newest") result = [...result].sort((a, b) => (a.updatedAt < b.updatedAt ? 1 : -1))

    return result
  }, [debouncedQuery, filters])

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE))
  const pageItems = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)

  function updateFilters(next: Partial<CourseFilterState>) {
    setFilters((f) => ({ ...f, ...next }))
    setPage(1)
  }

  return (
    <div className="bg-surface py-10">
      <div className="container-page">
        <div className="mb-8">
          <h1 className="text-2xl font-extrabold text-ink-900 sm:text-3xl">Explore Courses</h1>
          <p className="mt-1.5 text-sm text-ink-500">{filtered.length} courses found</p>
        </div>

        <div className="mb-6 flex flex-col gap-3 sm:flex-row">
          <div className="flex-1">
            <Input
              value={query}
              onChange={(e) => {
                setQuery(e.target.value)
                setPage(1)
              }}
              placeholder="Search courses, topics, or instructors"
              icon={<Search size={16} />}
            />
          </div>
          <Select value={filters.sort} onChange={(e) => updateFilters({ sort: e.target.value })} className="sm:w-56">
            <option value="relevance">Sort by: Relevance</option>
            <option value="rating">Highest Rated</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
            <option value="newest">Newest</option>
          </Select>
          <Button variant="secondary" className="sm:hidden" icon={<SlidersHorizontal size={16} />} onClick={() => setMobileFiltersOpen((v) => !v)}>
            Filters
          </Button>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[260px_1fr]">
          <aside className={mobileFiltersOpen ? "block" : "hidden lg:block"}>
            <CourseFilters filters={filters} onChange={updateFilters} />
          </aside>

          <div>
            {pageItems.length === 0 ? (
              <EmptyState icon={<Search size={22} />} title="No courses match your filters" description="Try adjusting your search or clearing a filter." />
            ) : (
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
                {pageItems.map((course) => (
                  <CourseCard key={course.id} course={course} />
                ))}
              </div>
            )}

            <div className="mt-10">
              <Pagination page={page} totalPages={totalPages} onChange={setPage} />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
