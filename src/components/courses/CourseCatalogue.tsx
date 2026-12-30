"use client";

import type { Course } from "@/types/api";
import { CourseCard } from "@/components/cards/course-card";
import { coursePath } from "@/lib/course-seo";

export default function CourseCatalogue({ courses }: { courses: Course[] }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8 items-stretch">
      {courses.map((course) => <CourseCard key={course.id} course={course} href={coursePath(course)} />)}
    </div>
  );
}
