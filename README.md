# Skillbridge — Online E-Learning Platform (Frontend)

A complete, responsive frontend for an online learning platform, built with React, TypeScript, and Tailwind CSS. All data is static/mock — there is no backend.

## Tech Stack

- React 19 + TypeScript
- Vite
- Tailwind CSS v4
- React Router v7
- lucide-react + react-icons (icons)

## Getting Started

```bash
npm install
npm run dev       # start local dev server
npm run build     # production build (outputs to /dist)
npm run preview   # preview the production build
```

## Project Structure

```
src/
  components/
    ui/            reusable primitives — Button, Input, Modal, Card, Rating, Accordion...
    common/        Header, Footer, Sidebar, Topbar, EmptyState, StatCard
    course/        CourseCard, CategoryCard, InstructorCard, TestimonialCard, CourseFilters
    landing/       marketing page sections (Hero, PopularCourses, FAQSection...)
    dashboard/     student dashboard widgets
    admin/         admin-only components (FileUpload, etc.)
  layouts/         MainLayout, AuthLayout, DashboardLayout, AdminLayout
  pages/           route-level pages, grouped by area (auth/, student/, admin/)
  hooks/           useDebounce, useDisclosure, useMediaQuery
  utils/           formatting helpers, className helper
  types/           shared TypeScript interfaces
  data/            mock JSON data + typed accessor helpers
```

## Pages Implemented

- **Landing** — header, hero, trusted-by, popular courses, categories, why-choose-us, learning journey, featured instructors, testimonials, FAQ, newsletter, footer
- **Auth** — Login, Sign Up (split-screen layout)
- **Course Listing** — search, filters (category/level/price/rating), sort, pagination
- **Course Details** — curriculum accordion, instructor card, reviews, sticky purchase card, related courses
- **Student Dashboard** — overview, my courses, schedule, certificates, settings
- **Admin — Course Management** — listing, add/edit multi-section form, delete confirmation
- **Admin — User Management** — listing with data table, user profile detail page

## Notes

- All content (courses, instructors, users, reviews...) is mock data in `src/data/*.json`, typed via `src/types`.
- Fully responsive from mobile through large desktop.
- Deploy the `/dist` folder to Vercel, Netlify, or any static host after running `npm run build`.
