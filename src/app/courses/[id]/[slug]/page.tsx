import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { Badge } from "@/components/ui/badge";
import CourseEnroll from "@/components/courses/CourseEnroll";
import { convertByteDataToImageUrl, getFallbackImage } from "@/lib/image-utils";
import { courseDescription, coursePath, courseSlug, SITE_URL } from "@/lib/course-seo";
import { getPublicCourse } from "@/lib/public-courses";

export const dynamic = "force-dynamic";

type Props = { params: { id: string; slug: string } };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const course = await getPublicCourse(params.id);
  if (!course) notFound();
  const title = course.title + " | Learn Arabic with Rose";
  const description = courseDescription(course);
  const canonical = SITE_URL + coursePath(course);
  return {
    title, description,
    alternates: { canonical },
    openGraph: { title, description, url: canonical, type: "website" },
  };
}

export default async function CoursePage({ params }: Props) {
  const course = await getPublicCourse(params.id);
  if (!course) notFound();
  // Keep old shared links working if Rose edits the course title.
  if (params.slug !== courseSlug(course.title)) redirect(coursePath(course));
  const image = convertByteDataToImageUrl(course.thumbnail || course.image, getFallbackImage("course"));

  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-secondary/10 to-accent/10">
      <Navbar />
      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
        <nav aria-label="Breadcrumb" className="mb-6 text-sm text-primary">
          <Link href="/" className="underline">Home</Link> / <Link href="/courses" className="underline">Courses</Link>
        </nav>
        <article className="rounded-3xl bg-white shadow-lg overflow-hidden border border-primary/10">
          <header className="p-6 sm:p-8 bg-gradient-to-br from-white via-accent/10 to-secondary/10">
            <div className="grid sm:grid-cols-3 gap-6 items-center">
              <div className="sm:col-span-2">
                <h1 className="text-3xl sm:text-4xl font-bold text-primary break-words">{course.title}</h1>
                <div className="flex flex-wrap gap-2 mt-4">
                  <Badge variant="secondary">{course.accent}</Badge>
                  <Badge>{course.level}</Badge>
                </div>
                <dl className="flex flex-wrap gap-5 mt-5">
                  <div><dt className="text-sm">Duration</dt><dd className="font-semibold">{course.duration}</dd></div>
                  <div><dt className="text-sm">Students</dt><dd className="font-semibold">{course.students}</dd></div>
                  <div><dt className="text-sm">Price</dt><dd className="font-semibold">${course.price}</dd></div>
                </dl>
              </div>
              {/* Same course image and fallback as the existing cards. */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={image} alt={course.title} className="rounded-2xl w-full h-48 object-cover" />
            </div>
          </header>
          <section className="p-6 sm:p-8">
            <h2 className="text-2xl font-bold text-primary mb-5">Course Description</h2>
            <div className="prose prose-sm sm:prose-base md:prose-lg max-w-none text-foreground/90">
              <ReactMarkdown remarkPlugins={[remarkGfm]}>{course.description}</ReactMarkdown>
            </div>
            <div className="mt-8">
              <CourseEnroll course={{ ...course, image: null, thumbnail: null }} />
            </div>
          </section>
        </article>
      </main>
      <Footer />
    </div>
  );
}
