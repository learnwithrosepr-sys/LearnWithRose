// Only the existing public read endpoint is used. Never use admin cookies,
// local placeholders, or fabricated courses for public pages or the sitemap.
import { cache } from "react";
import type { Course } from "@/types/api";
import { isCourseId } from "./course-seo";

function backendUrl(): string {
  const base = process.env.NEXT_PUBLIC_API_BASE_URL;
  if (!base) throw new Error("Course API is not configured");
  return base.replace(/\/+$/, "") + "/api/v2/courses";
}

function validCourse(value: unknown): value is Course {
  if (typeof value !== "object" || value === null) return false;
  const course = value as Partial<Course>;
  return (typeof course.id === "string" || typeof course.id === "number")
    && isCourseId(String(course.id))
    && typeof course.title === "string" && course.title.trim().length > 0
    && typeof course.description === "string";
}

async function request(url: string): Promise<Response> {
  return fetch(url, {
    method: "GET",
    headers: { Accept: "application/json" },
    cache: "no-store",
    signal: AbortSignal.timeout(15000),
  });
}

export const getPublicCourses = cache(async (): Promise<Course[]> => {
  const response = await request(backendUrl());
  if (!response.ok) throw new Error("Public courses API unavailable: " + response.status);
  const data: unknown = await response.json();
  if (!Array.isArray(data) || !data.every(validCourse)) {
    throw new Error("Unexpected public courses API response");
  }
  return [...data].sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
});

// Derive detail pages from the same public list as the catalogue, so no
// non-listed or private records can be exposed. React memoizes per render.
export const getPublicCourse = cache(async (id: string): Promise<Course | null> => {
  if (!isCourseId(id)) return null;
  const courses = await getPublicCourses();
  return courses.find((course) => String(course.id) === id) ?? null;
});
