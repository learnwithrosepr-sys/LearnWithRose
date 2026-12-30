import type { MetadataRoute } from "next";
import { getPublicCourses } from "@/lib/public-courses";
import { SITE_URL, coursePath } from "@/lib/course-seo";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  // An upstream error must fail rather than submit an empty or fake course list.
  const courses = await getPublicCourses();
  return [
    { url: SITE_URL + "/" },
    { url: SITE_URL + "/courses" },
    { url: SITE_URL + "/blog" },
    ...courses.map((course) => ({ url: SITE_URL + coursePath(course) })),
  ];
}
