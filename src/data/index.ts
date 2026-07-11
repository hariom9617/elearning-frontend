import coursesRaw from "./courses.json"
import instructorsRaw from "./instructors.json"
import categoriesRaw from "./categories.json"
import testimonialsRaw from "./testimonials.json"
import faqsRaw from "./faqs.json"
import usersRaw from "./users.json"
import type { Course, Instructor, Category, Testimonial, FAQ, StudentUser } from "@/types"

export const courses = coursesRaw as Course[]
export const instructors = instructorsRaw as Instructor[]
export const categories = categoriesRaw as Category[]
export const testimonials = testimonialsRaw as Testimonial[]
export const faqs = faqsRaw as FAQ[]
export const users = usersRaw as StudentUser[]

export const currentUser = users.find((u) => u.id === "user-1")!

export function getInstructorById(id: string) {
  return instructors.find((i) => i.id === id)
}

export function getCourseBySlug(slug: string) {
  return courses.find((c) => c.slug === slug)
}

export function getCourseById(id: string) {
  return courses.find((c) => c.id === id)
}

export function getRelatedCourses(course: Course, count = 4) {
  return courses.filter((c) => c.category === course.category && c.id !== course.id).slice(0, count)
}
