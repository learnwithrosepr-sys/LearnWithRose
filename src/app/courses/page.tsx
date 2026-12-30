import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import CourseCatalogue from "@/components/courses/CourseCatalogue";
import { SITE_URL } from "@/lib/course-seo";
import { getPublicCourses } from "@/lib/public-courses";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Palestinian & Jordanian Arabic Courses | Learn Arabic with Rose",
  description: "Explore Rose's Palestinian–Jordanian Arabic courses and choose the learning format that suits your goals.",
  alternates: { canonical: SITE_URL + "/courses" },
  openGraph: {
    title: "Palestinian & Jordanian Arabic Courses | Learn Arabic with Rose",
    description: "Explore Rose's spoken Arabic courses and choose your learning format.",
    url: SITE_URL + "/courses",
    type: "website",
  },
};

export default async function CoursesPage() {
  const courses = await getPublicCourses();
  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-secondary/10 to-accent/10">
      <Navbar />
      <main className="max-w-7xl mx-auto py-12 sm:py-16 px-4 sm:px-6 lg:px-8">
        <h1 className="text-center text-3xl sm:text-5xl font-bold text-primary mb-4">Palestinian–Jordanian Arabic Courses</h1>
        <p className="text-center max-w-3xl mx-auto mb-10 text-foreground">Find your course and learn Arabic with Rose.</p>
        {courses.length ? <CourseCatalogue courses={courses} /> : <p className="text-center">No courses are currently listed.</p>}
      </main>
      <Footer />
    </div>
  );
}
