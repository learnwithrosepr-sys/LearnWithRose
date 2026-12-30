"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import EnrollModal from "@/components/modals/EnrollModal";
import type { Course } from "@/types/api";

export default function CourseEnroll({ course }: { course: Course }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button onClick={() => setOpen(true)} className="bg-primary text-white hover:bg-primary/90 w-full sm:w-auto text-base py-6">Enroll Now!</Button>
      <EnrollModal open={open} onClose={() => setOpen(false)} courses={[course]} selectedCourse={String(course.id)} />
    </>
  );
}
