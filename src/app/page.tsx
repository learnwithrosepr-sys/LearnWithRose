import type { Metadata } from "next";
import HomePageClient from "@/components/sections/HomePageClient";
import { getPublicCourses } from "@/lib/public-courses";
import { SITE_URL } from "@/lib/course-seo";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Learn Palestinian & Jordanian Arabic Online | Rose",
  description: "Learn Palestinian and Jordanian Arabic with Rose. Explore online group courses, private lessons and in-person Arabic classes in Amman.",
  alternates: { canonical: SITE_URL + "/" },
  openGraph: {
    title: "Learn Palestinian & Jordanian Arabic Online | Rose",
    description: "Explore Palestinian–Jordanian Arabic courses, culture and private lessons with Rose.",
    url: SITE_URL + "/",
    type: "website",
  },
};

export default async function HomePage() {
  try {
    const courses = await getPublicCourses();
    return <HomePageClient initialCourses={courses} coursesUnavailable={false} />;
  } catch (error) {
    console.error("Could not load public courses for the homepage", error);
    return <HomePageClient initialCourses={[]} coursesUnavailable />;
  }
}
