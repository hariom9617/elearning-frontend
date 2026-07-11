import { Routes, Route } from "react-router-dom"
import { MainLayout } from "@/layouts/MainLayout"
import { AuthLayout } from "@/layouts/AuthLayout"
import { DashboardLayout } from "@/layouts/DashboardLayout"
import { AdminLayout } from "@/layouts/AdminLayout"

import { Home } from "@/pages/Home"
import { CourseListing } from "@/pages/CourseListing"
import { CourseDetails } from "@/pages/CourseDetails"

import { Login } from "@/pages/auth/Login"
import { Signup } from "@/pages/auth/Signup"

import { DashboardOverview } from "@/pages/student/DashboardOverview"
import { MyCourses } from "@/pages/student/MyCourses"
import { Schedule } from "@/pages/student/Schedule"
import { Certificates } from "@/pages/student/Certificates"
import { Settings } from "@/pages/student/Settings"

import { AdminOverview } from "@/pages/admin/AdminOverview"
import { AdminCourseListing } from "@/pages/admin/AdminCourseListing"
import { AddEditCourse } from "@/pages/admin/AddEditCourse"
import { AdminUserListing } from "@/pages/admin/AdminUserListing"
import { AdminUserProfile } from "@/pages/admin/AdminUserProfile"

import { NotFound } from "@/pages/NotFound"

function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/courses" element={<CourseListing />} />
        <Route path="/courses/:slug" element={<CourseDetails />} />
      </Route>

      <Route element={<AuthLayout />}>
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
      </Route>

      <Route element={<DashboardLayout />}>
        <Route path="/dashboard" element={<DashboardOverview />} />
        <Route path="/dashboard/courses" element={<MyCourses />} />
        <Route path="/dashboard/schedule" element={<Schedule />} />
        <Route path="/dashboard/certificates" element={<Certificates />} />
        <Route path="/dashboard/settings" element={<Settings />} />
      </Route>

      <Route element={<AdminLayout />}>
        <Route path="/admin" element={<AdminOverview />} />
        <Route path="/admin/courses" element={<AdminCourseListing />} />
        <Route path="/admin/courses/new" element={<AddEditCourse />} />
        <Route path="/admin/courses/:id/edit" element={<AddEditCourse />} />
        <Route path="/admin/users" element={<AdminUserListing />} />
        <Route path="/admin/users/:id" element={<AdminUserProfile />} />
      </Route>

      <Route path="*" element={<NotFound />} />
    </Routes>
  )
}

export default App
