/**
 * Published guides and buyer pages (the organic search plan's pages). One
 * list drives the sitemap, the /guides index, the footer and "next reading"
 * links, so a page only appears anywhere once it's listed here, published.
 * Dates are real publish/update dates: change `updated` only when the page's
 * substance changes (facts re-checked, sections added).
 */

export type Resource = {
  /** Plan ID (A, B, C…), for cross-references in the plan. */
  id: string;
  path: string;
  /** H1 and listing title. */
  title: string;
  /** Short label for links and the footer. */
  short: string;
  description: string;
  kind: "product" | "comparison" | "guide";
  published: string;
  updated: string;
};

export const RESOURCES: Resource[] = [
  {
    id: "B",
    path: "/google-maps-scraper",
    title: "Looking for a Google Maps scraper? See what a local search really returns",
    short: "Google Maps lead finder",
    description: "Which business details a Google Maps search can give you, where public emails come from, what is often missing, and how to turn one local search into a shortlist.",
    kind: "product",
    published: "2026-12-04",
    updated: "2026-12-04",
  },
  {
    id: "C",
    path: "/google-maps-lead-generation-tools",
    title: "Google Maps lead generation tools compared for freelancers",
    short: "Google Maps lead tools compared",
    description: "Locenti, Outscraper, Apify, D7 Lead Finder and NotiQ compared by what they bill for, free access, where contact details come from, export and outreach.",
    kind: "comparison",
    published: "2026-12-04",
    updated: "2026-12-04",
  },
  {
    id: "D",
    path: "/guides/find-businesses-without-websites",
    title: "How to find local businesses without a website",
    short: "Find businesses without a website",
    description: "Find local businesses with no website listed, check which ones really have none, and build a shortlist for your next web design pitch, with a free worksheet.",
    kind: "guide",
    published: "2026-12-04",
    updated: "2026-12-04",
  },
];

export function resource(id: string): Resource {
  const r = RESOURCES.find((x) => x.id === id);
  if (!r) throw new Error(`Unknown resource ${id}`);
  return r;
}

/** "4 December 2026" from an ISO date, independent of the server's time zone. */
export function formatResourceDate(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  return `${d} ${["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"][m - 1]} ${y}`;
}
