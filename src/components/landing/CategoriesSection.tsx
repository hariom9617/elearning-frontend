import { categories } from "@/data"
import { CategoryCard } from "@/components/course/CategoryCard"
import { SectionHeading } from "./SectionHeading"

export function CategoriesSection() {
  return (
    <section className="bg-white py-20">
      <div className="container-page">
        <SectionHeading
          eyebrow="Explore"
          title="Browse by Category"
          description="Find the right path for wherever you're headed next."
        />
        <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-5">
          {categories.map((cat) => (
            <CategoryCard key={cat.id} category={cat} />
          ))}
        </div>
      </div>
    </section>
  )
}
