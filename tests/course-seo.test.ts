import { describe, expect, it } from "vitest";
import { courseDescription, coursePath, courseSlug, isCourseId } from "../src/lib/course-seo";

describe("SEO-friendly course routes", () => {
  it("uses a readable slug and immutable ID", () => {
    expect(coursePath({ id: 42, title: "Palestinian & Jordanian Arabic" }))
      .toBe("/courses/42/palestinian-jordanian-arabic");
  });
  it("keeps same-title courses distinct", () => {
    expect(coursePath({ id: 42, title: "Arabic" })).not.toBe(coursePath({ id: 43, title: "Arabic" }));
  });
  it("handles accents, Arabic and punctuation-only titles", () => {
    expect(courseSlug("L'arabé")).toBe("l-arabe");
    expect(courseSlug("العربية")).toBe("العربية");
    expect(courseSlug("!!!")).toBe("arabic-course");
  });
  it("validates IDs", () => {
    expect(isCourseId("123")).toBe(true);
    expect(isCourseId("abc-123")).toBe(true);
    expect(isCourseId("../123")).toBe(false);
    expect(isCourseId("")).toBe(false);
  });
  it("uses plain text instead of markdown for metadata", () => {
    expect(courseDescription({ title: "Arabic", description: "**Learn** [spoken Arabic](https://example.com)." }))
      .toBe("Learn spoken Arabic.");
  });
  it("truncates long descriptions", () => {
    expect(courseDescription({ title: "Arabic", description: "Palestinian Arabic ".repeat(40) }).length).toBeLessThanOrEqual(155);
  });
});
