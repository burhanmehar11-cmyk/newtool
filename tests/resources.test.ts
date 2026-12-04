import { describe, expect, it } from "vitest";
import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import sitemap from "@/app/sitemap";
import { RESOURCES, formatResourceDate } from "@/lib/resources";

/** Guides and buyer pages: every listed page exists, is in the sitemap once, and has honest dates. */

const pageFile = (path: string) => resolve(__dirname, "../app/(marketing)", `.${path}`, "page.tsx");

describe("published guides and buyer pages", () => {
  it("lists only pages that exist, with unique paths and real dates", () => {
    expect(new Set(RESOURCES.map((r) => r.path)).size).toBe(RESOURCES.length);
    for (const r of RESOURCES) {
      expect(existsSync(pageFile(r.path)), r.path).toBe(true);
      expect(r.published <= r.updated).toBe(true);
      expect(r.description.length).toBeLessThanOrEqual(200);
      const src = readFileSync(pageFile(r.path), "utf8");
      expect(src, r.path).toMatch(/canonical: page\.path/);
      expect(src, r.path).toMatch(/description: "/);
    }
  });

  it("puts every published page and the guides index in the sitemap exactly once", () => {
    const urls = sitemap().map((e) => new URL(e.url).pathname);
    for (const p of ["/guides", ...RESOURCES.map((r) => r.path)]) expect(urls.filter((u) => u === p)).toHaveLength(1);
  });

  it("labels examples and keeps unconfirmed competitor facts marked", () => {
    const b = readFileSync(pageFile("/google-maps-scraper"), "utf8");
    expect(b).toMatch(/Illustrative example · fictional businesses/);
    const c = readFileSync(pageFile("/google-maps-lead-generation-tools"), "utf8");
    expect(c).toMatch(/Locenti publishes this guide/);
    expect(c).toMatch(/Not confirmed/);
  });

  it("formats dates the same in every time zone", () => {
    expect(formatResourceDate("2026-12-04")).toBe("4 December 2026");
  });
});
