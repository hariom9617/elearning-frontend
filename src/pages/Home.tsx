import { Hero } from "@/components/landing/Hero"
import { TrustedBy } from "@/components/landing/TrustedBy"
import { PopularCourses } from "@/components/landing/PopularCourses"
import { CategoriesSection } from "@/components/landing/CategoriesSection"
import { WhyChooseUs } from "@/components/landing/WhyChooseUs"
import { LearningJourney } from "@/components/landing/LearningJourney"
import { FeaturedInstructors } from "@/components/landing/FeaturedInstructors"
import { TestimonialsSection } from "@/components/landing/TestimonialsSection"
import { FAQSection } from "@/components/landing/FAQSection"
import { Newsletter } from "@/components/landing/Newsletter"

export function Home() {
  return (
    <>
      <Hero />
      <TrustedBy />
      <PopularCourses />
      <CategoriesSection />
      <WhyChooseUs />
      <LearningJourney />
      <FeaturedInstructors />
      <TestimonialsSection />
      <FAQSection />
      <Newsletter />
    </>
  )
}
