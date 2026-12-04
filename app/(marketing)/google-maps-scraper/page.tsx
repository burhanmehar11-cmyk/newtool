import type { Metadata } from "next";
import Link from "next/link";
import { ArticleShell, CtaBox, DataTable, NextReading, SampleLabel } from "@/components/marketing/articles/article-shell";
import { PRICING_LIVE } from "@/config/milestone";
import { plans } from "@/config/plans";
import { trialDays } from "@/lib/admin";
import { resource } from "@/lib/resources";

const page = resource("B");

export const metadata: Metadata = {
  title: { absolute: "Google Maps Scraper for Local Business Leads | Locenti" },
  description: "See which business details a Google Maps search can uncover, where public emails come from, and how to turn a local search into a shortlist with Locenti.",
  alternates: { canonical: page.path },
  openGraph: { type: "article", title: "Google Maps Scraper for Local Business Leads | Locenti", url: page.path },
};

const starter = PRICING_LIVE ? plans.find((p) => p.id === "starter")?.monthlyPriceUsd : null;

export default function GoogleMapsScraperPage() {
  return (
    <ArticleShell
      page={page}
      eyebrow="Google Maps lead finder"
      lede={
        <p>
          If you search for dentists in one city, what will you actually get? Locenti answers that without scraping Google Maps pages: it asks Google&apos;s official Places API for the listings, then reads each business&apos;s own website for a public email address. Here is
          what comes back, what is often missing, and how to repeat the search yourself.
        </p>
      }
    >
      <SampleLabel>Illustrative example · fictional businesses, real Locenti fields</SampleLabel>
      <p>
        A search for <strong>dentists in Austin, Texas</strong> with the default filters (must show an email; open businesses only) returns rows like these. Names and addresses below are made up; the columns, the email labels and the reasons a business is left out
        are the ones Locenti shows.
      </p>
      <DataTable
        caption="Example Locenti search result for dentists in Austin, Texas (fictional)"
        head={["Business", "Category · rating", "Website", "Public email (where it was found)", "Phone", "Result"]}
        rows={[
          ["Lakeview Family Dental", "Dentist · 4.8 (214)", "lakeviewdental.example", "hello@lakeviewdental.example · role address, contact page", "Listed", "Shown"],
          ["Barton Creek Smiles", "Cosmetic dentist · 4.6 (98)", "bartoncreeksmiles.example", "dr.ruiz@bartoncreeksmiles.example · named address, team page", "Listed", "Shown"],
          ["South Congress Dental Care", "Dentist · 4.9 (41)", "socodental.example", "No email published (contact form only)", "Listed", "Left out: no email"],
          ["Riverside Kids Dentistry", "Pediatric dentist · 4.7 (63)", "None listed", "Nothing to read without a website", "Listed", "Left out: no website"],
        ]}
        note="With the Email filter on, only the first two rows appear; the summary under the results counts the rest (for example “1 without an email, 1 without a website”). Turn the Email filter off to see all four."
      />

      <h2 id="listing">What comes from the Google Maps listing</h2>
      <p>For every business, the Places API gives Locenti the details Google shows on the listing:</p>
      <ul>
        <li>name, address and Google Maps link</li>
        <li>category (for example “Cosmetic dentist”)</li>
        <li>Google rating and number of reviews</li>
        <li>phone number and website, when the business has listed them</li>
        <li>whether it is open, or temporarily closed</li>
      </ul>
      <p>
        You can filter on these before anything is counted: a minimum rating (3.5, 4.0 or 4.5), a minimum number of reviews (10, 50 or 100), businesses that must list a phone or a website, and open businesses only. Each search returns up to 60 matching businesses.
      </p>

      <h2 id="emails">What needs website research: the email</h2>
      <p>
        Google listings don&apos;t include email addresses. To find one, Locenti opens the business&apos;s own website: first the homepage, then, if that shows nothing, up to eight likely pages such as contact, about or team, and privacy pages. It respects each site&apos;s{" "}
        <code>robots.txt</code> and only keeps addresses the site actually shows. It never guesses patterns like info@ or firstname@.
      </p>
      <p>Every email it finds is labelled and linked to the page it came from, so you can check it before writing:</p>
      <ul>
        <li>
          <strong>Role address</strong>, such as hello@, info@ or bookings@: a shared business inbox.
        </li>
        <li>
          <strong>Named address</strong>, such as dr.ruiz@: a person&apos;s work address the business published. Locenti doesn&apos;t claim this person is the owner; the linked page shows who it belongs to.
        </li>
      </ul>
      <p>Locenti also checks that the email&apos;s domain is set up to receive mail, and drops addresses on domains that can&apos;t.</p>

      <h2 id="missing">What may be missing</h2>
      <ul>
        <li>
          <strong>No website listed:</strong> there is nothing to read, so there is no email. If these are the businesses you want, see{" "}
          <Link href={resource("D").path}>how to find local businesses without a website</Link>.
        </li>
        <li>
          <strong>A contact form instead of an address:</strong> common with dentists, lawyers and clinics. These businesses are left out when the Email filter is on.
        </li>
        <li>
          <strong>A site that blocks automated reading</strong> in its robots.txt, or that is down: Locenti skips it rather than working around it.
        </li>
        <li>
          <strong>Owner names:</strong> Locenti doesn&apos;t look up owners or personal email addresses. You get what the business itself publishes.
        </li>
      </ul>
      <p>
        So the honest answer to “what will I get?” is: every matching listing, and a public email for the businesses whose websites show one. How many that is depends on the niche and city; businesses that rely on booking platforms or contact forms publish fewer addresses.
      </p>

      <h2 id="export">Saving and exporting</h2>
      <p>
        Pick the businesses you want and save them as leads, or save and download a CSV in one step. The CSV has these columns: Business, Website, Emails, Business type, City, Source, Google Maps link, Research, Fit, Notes and Saved. Phone numbers, addresses and ratings
        stay in the live search results and aren&apos;t exported, because Google&apos;s terms don&apos;t allow storing most listing details. Only businesses with a website can be saved, since the next step reads their site.
      </p>

      <h2 id="repeat">How to repeat this search</h2>
      <ol>
        <li>
          <Link href="/sign-up">Start a free trial</Link> ({trialDays()} days, no card needed).
        </li>
        <li>Open Discover and choose Google Maps.</li>
        <li>Type a business type (any wording works, for example “dentists”) and a city, plus state and country if the name is ambiguous.</li>
        <li>Leave Email ticked, choose how many you want (20, 40 or 60) and search.</li>
        <li>Each email in the results links to the page it was found on. Check the ones you like, then save the businesses worth contacting.</li>
      </ol>
      <p>
        Each business returned uses one unit. Trial workspaces can find 200 businesses a month.{starter ? ` Paid plans start at $${starter} a month.` : " Paid plans are coming soon."} After saving, Locenti can research each website (what it shows, and what&apos;s missing, like online booking) and draft a
        personal first email that you review and approve before anything is sent from your own mailbox.
      </p>

      <CtaBox title="Run your first local search" text={`Search any business type in any city and see which ones publish an email. ${trialDays()}-day free trial, no card needed.`} />

      <h2 id="other-tools">When another tool fits better</h2>
      <p>Locenti is built for freelancers and small agencies who want a short list of businesses they can actually contact, and a relevant first email. It isn&apos;t the best fit if you need:</p>
      <ul>
        <li>
          <strong>Bulk data:</strong> tens of thousands of rows with every listing field, reviews or photos, for analysis or resale to your own systems. A data extraction service is built for that volume.
        </li>
        <li>
          <strong>An API for your own code:</strong> developer platforms let you run and schedule scrapers from your pipeline.
        </li>
        <li>
          <strong>Phone-first lists</strong> for cold calling, where a website and email don&apos;t matter.
        </li>
      </ul>
      <p>
        We compared five options, including tools for those jobs, in <Link href={resource("C").path}>Google Maps lead generation tools compared for freelancers</Link>.
      </p>

      <NextReading ids={["C", "D"]} />
    </ArticleShell>
  );
}
