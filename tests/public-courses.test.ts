import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

// Next provides React's server cache at render time. Tests use a passthrough
// to exercise request handling without a React Server Components runtime.
vi.mock("react", () => ({ cache: (fn: unknown) => fn }));
import { getPublicCourses, getPublicCourse } from "../src/lib/public-courses";

const sample = { id: 7, title: "Arabic", description: "Learn spoken Arabic", order: 2 };

beforeEach(() => {
  vi.stubEnv("NEXT_PUBLIC_API_BASE_URL", "https://backend.example/");
});
afterEach(() => {
  vi.unstubAllGlobals();
  vi.unstubAllEnvs();
});

describe("public course reads", () => {
  it("uses the existing public endpoint without credentials", async () => {
    const fetchMock = vi.fn().mockResolvedValue(new Response(JSON.stringify([sample])));
    vi.stubGlobal("fetch", fetchMock);
    expect(await getPublicCourses()).toEqual([sample]);
    expect(fetchMock).toHaveBeenCalledWith("https://backend.example/api/v2/courses",
      expect.objectContaining({ cache: "no-store", method: "GET" }));
    expect(fetchMock.mock.calls[0][1].headers).not.toHaveProperty("Authorization");
  });

  it("returns no record for unknown IDs in a successful public list", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response(JSON.stringify([sample]))));
    expect(await getPublicCourse("999")).toBeNull();
  });

  it("does not replace a backend outage with invented courses or a false 404", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response("", { status: 503 })));
    await expect(getPublicCourse("7")).rejects.toThrow("503");
  });

  it("does not accept malformed responses", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response(JSON.stringify({ error: "failed" }))));
    await expect(getPublicCourses()).rejects.toThrow("Unexpected public courses API response");
  });

  it("rejects unsafe IDs without making a backend request", async () => {
    const fetchMock = vi.fn();
    vi.stubGlobal("fetch", fetchMock);
    expect(await getPublicCourse("../7")).toBeNull();
    expect(fetchMock).not.toHaveBeenCalled();
  });
});
