import type { Course } from "@/types/api";

export const SITE_URL = "https://learnarabicwithrose.com";

export function isCourseId(id: string): boolean {
  return /^[a-zA-Z0-9_-]+$/.test(id);
}

export function courseSlug(title: string): string {
  return title.normalize("NFKD").replace(new RegExp("\\p{M}", "gu"), "").toLowerCase()
    .replace(new RegExp("[^\\p{L}\\p{N}]+", "gu"), "-").replace(/^-+|-+$/g, "")
    .slice(0, 100).replace(/-+$/g, "") || "arabic-course";
}

export function coursePath(course: Pick<Course, "id" | "title">): string {
  return "/courses/" + encodeURIComponent(String(course.id)) + "/" + encodeURIComponent(courseSlug(course.title));
}

export function courseDescription(course: Pick<Course, "title" | "description">): string {
  const text = course.description
    .replace(/!\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/<[^>]*>/g, " ")
    .replace(/^[\s#>*+-]+/gm, "")
    .replace(/[*_`~]/g, "")
    .replace(/\s+/g, " ").trim();
  if (!text) return "Explore " + course.title + " with Learn Arabic with Rose.";
  if (text.length <= 155) return text;
  const excerpt = text.slice(0, 152);
  const boundary = excerpt.lastIndexOf(" ");
  return (boundary > 100 ? excerpt.slice(0, boundary) : excerpt) + "…";
}
