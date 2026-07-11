export interface Instructor {
  id: string
  name: string
  designation: string
  avatar: string
  rating: number
  studentsCount: number
  coursesCount: number
  bio?: string
}

export interface Category {
  id: string
  name: string
  icon: string
  coursesCount: number
}

export interface CurriculumLecture {
  id: string
  title: string
  duration: string
  preview?: boolean
}

export interface CurriculumSection {
  id: string
  title: string
  lectures: CurriculumLecture[]
}

export interface Review {
  id: string
  studentName: string
  avatar: string
  rating: number
  date: string
  comment: string
}

export interface Course {
  id: string
  slug: string
  title: string
  category: string
  level: "Beginner" | "Intermediate" | "Advanced"
  thumbnail: string
  banner: string
  instructorId: string
  rating: number
  reviewsCount: number
  studentsCount: number
  duration: string
  lecturesCount: number
  price: number
  originalPrice?: number
  bestseller?: boolean
  status: "Published" | "Draft" | "Pending"
  updatedAt: string
  overview: string
  outcomes: string[]
  curriculum: CurriculumSection[]
  includes: string[]
  reviews: Review[]
}

export interface Testimonial {
  id: string
  name: string
  role: string
  avatar: string
  quote: string
  rating: number
}

export interface FAQ {
  id: string
  question: string
  answer: string
}

export interface StudentUser {
  id: string
  name: string
  email: string
  mobile: string
  avatar: string
  role: "Student" | "Instructor" | "Admin"
  status: "Active" | "Inactive" | "Suspended"
  joinDate: string
  enrolledCourseIds: string[]
  certificatesCount: number
}
