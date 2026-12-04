import type { Metadata } from "next";
import Link from "next/link";
import { ArticleShell, CtaBox, DataTable, NextReading } from "@/components/marketing/articles/article-shell";
import { PRICING_LIVE } from "@/config/milestone";
import { plans } from "@/config/plans";
import { trialDays } from "@/lib/admin";
import { formatResourceDate, resource } from "@/lib/resources";

const page = resource("C");
const CHECKED = formatResourceDate("2026-12-04");

export const metadata: Metadata = {
  title: { absolute: "Best Google Maps Lead Generation Tools for Freelancers | Locenti" },
  description: "Compare Google Maps lead tools by public contact data, export options, pricing model and how much work it takes to prepare a relevant first email.",
  alternates: { canonical: page.path },
  openGraph: { type: "article", title: "Best Google Maps Lead Generation Tools for Freelancers | Locenti", url: page.path },
};

const price = (id: string) => plans.find((p) => p.id === id)?.monthlyPriceUsd;

const NC = <span className="text-slate/80">Not confirmed</span>;

const src = (href: string, label: string) => (
  <a href={href} target="_blank" rel="noopener noreferrer">
    {label}
  </a>
);

export default function LeadToolsPage() {
  return (
    <ArticleShell
      page={page}
      wide
      eyebrow="Buyer's guide"
      lede={
        <p>
          Five tools that turn a Google Maps search into leads, compared by the job you need done: exporting listings, finding public contact details, or preparing outreach. We publish Locenti, one of the five, so we&apos;ve kept to facts each vendor states on its own
          pages and marked what we couldn&apos;t confirm.
        </p>
      }
    >
      <div className="rounded-xl border border-line bg-surface p-4 text-sm leading-6 text-slate">
        <strong className="text-ink">How this comparison was made.</strong> Prices and features were checked on each vendor&apos;s own website on {CHECKED}. We haven&apos;t yet run the same search through every tool, so nothing below is a measured result; it&apos;s what
        each vendor documents. Prices change: check the linked pages before you buy. Locenti publishes this guide.
      </div>

      <h2 id="by-job">Start with the job</h2>
      <ul>
        <li>
          <strong>Export lots of listings</strong> into a spreadsheet or your own system: Outscraper or Apify.
        </li>
        <li>
          <strong>Build lists fast every day</strong> by niche and location: D7 Lead Finder.
        </li>
        <li>
          <strong>Find businesses with a public email and write a relevant first message</strong> you approve yourself: Locenti.
        </li>
        <li>
          <strong>Automate outreach</strong> with AI agents sending on your behalf: NotiQ.
        </li>
      </ul>

      <h2 id="table">The comparison</h2>
      <DataTable
        caption="Google Maps lead generation tools compared"
        head={["Tool", "Suits", "What you pay for", "Free access", "Contact details", "Export", "Outreach", "Last checked"]}
        rows={[
          [
            "Locenti",
            "Freelancers and small agencies pitching local businesses",
            PRICING_LIVE ? `Monthly plan: Starter $${price("starter")}, Growth $${price("growth")}, Agency $${price("agency")}; one unit per business returned` : "Free trial now; paid plans coming soon (one unit per business returned)",
            `${trialDays()}-day free trial, no card; 200 businesses a month on the trial`,
            "Public emails from the business's own website, labelled role or named, linked to the page found on",
            "CSV (11 columns)",
            "Yes: AI drafts from website research; you approve; sends from your own mailbox",
            CHECKED,
          ],
          ["Outscraper", "Bulk listing exports and data work", "Pay as you go per record: $3 per 1,000 Google Maps businesses (501 to 100,000), $1 per 1,000 above", "First 500 businesses free; tiers reset every 30 days", "Separate Email Scraper service, priced on its own", NC, "No", CHECKED],
          ["Apify", "Developers and automation", "Depends on the scraper (“Actor”) you choose; most charge per event, such as per 1,000 places, plus optional contact add-ons", "$5 of platform credit a month, no card", "Depends on the Actor; many offer website contact add-ons", NC, "No", CHECKED],
          ["D7 Lead Finder", "Daily list-building by niche and location", "Monthly plan by searches per day: Starter 10, Agency 30, Professional 100", NC, NC, "Excel, CSV, PDF, plus Facebook and Google audience exports", "No built-in email sending documented", CHECKED],
          ["NotiQ", "Agencies wanting automated outreach", "Monthly plan by verified emails and sending accounts: Starter $59 (500 a month, 2 accounts), Pro $99 (1,000 a month, 5 accounts), Enterprise custom", "Free trial", "Verified emails (method not documented on the pages we checked)", NC, "Yes: AI outreach agents, including personalised videos", CHECKED],
        ]}
        note="“Not confirmed”: the vendor's pages we checked didn't state it. That doesn't mean the feature is missing."
      />

      <h2 id="locenti">Locenti</h2>
      <p>
        Locenti searches Google Maps through Google&apos;s official Places API, then reads each business&apos;s own website for a public email, and by default only returns businesses that show one. Each email is labelled as a shared inbox (role) or a person&apos;s work
        address (named) and links to the page it came from. Saved leads can be researched (what the website shows and lacks) and turned into short personal emails that you review before they go out from your own mailbox.
      </p>
      <p>
        <strong>Choose it if</strong> you sell a service to local businesses and want a short list you can contact today, with a reason to write to each. <strong>Look elsewhere if</strong> you need tens of thousands of rows, phone-only lists, an API for your own pipeline,
        or fully automated sending: Locenti returns up to 60 businesses per search and sends nothing you haven&apos;t approved. See <Link href={resource("B").path}>what a Locenti search returns</Link>.
      </p>

      <h2 id="outscraper">Outscraper</h2>
      <p>
        A data extraction service: run a Google Maps search and download the listings. Its pricing page lists the first 500 businesses free, then $3 per 1,000 up to 100,000 and $1 per 1,000 beyond, pay as you go with no monthly fee. Emails come from a separate Email Scraper
        service with its own price. ({src("https://outscraper.com/pricing/", "Outscraper pricing")})
      </p>
      <p>
        <strong>Choose it if</strong> you need volume, every listing field, or data for your own tools. <strong>The trade-off:</strong> you assemble the outreach yourself, and enrichment adds to the per-record cost.
      </p>

      <h2 id="apify">Apify</h2>
      <p>
        A platform where developers publish scrapers, called Actors, including many for Google Maps, each with its own pricing and fields. Apify&apos;s free plan includes $5 of platform credit a month; paid plans add more credit. ({src("https://apify.com/pricing", "Apify pricing")})
      </p>
      <p>
        <strong>Choose it if</strong> you&apos;re comfortable picking an Actor, reading its pricing tab and running it from code or the console. <strong>The trade-off:</strong> quality, fields and price vary by Actor, so compare a few before committing.
      </p>

      <h2 id="d7">D7 Lead Finder</h2>
      <p>
        A lead search tool with plans limited by searches per day (Starter 10, Agency 30, Professional 100, with more data such as reviews and mobile-friendly status on higher plans). Lists export to Excel, CSV or PDF, and to Facebook and Google audiences. (
        {src("https://d7leadfinder.com/auth/choose-plan/", "D7 plans")}, {src("https://help.d7leadfinder.com/en-us/article/can-i-export-my-lists-16zdus1/", "D7 export help")})
      </p>
      <p>
        <strong>Choose it if</strong> you build lists every day and want them in a spreadsheet or ad audience. <strong>The trade-off:</strong> unused daily searches don&apos;t carry over, and writing the outreach is up to you. We couldn&apos;t confirm current prices on
        D7&apos;s own pages.
      </p>

      <h2 id="notiq">NotiQ</h2>
      <p>
        An outreach-first product: it finds Google Maps businesses, verifies emails and runs AI outreach agents, including personalised videos. Plans are priced by verified emails per month and sending accounts: Starter $59 (500 emails, 2 accounts), Pro $99 (1,000 emails, 5
        accounts), Enterprise on request, with a free trial. ({src("https://notiq.io/pricing", "NotiQ pricing")})
      </p>
      <p>
        <strong>Choose it if</strong> you want outreach to run with as little hands-on work as possible. <strong>The trade-off:</strong> more automation means less review of each message; if you want to approve every email yourself, check how its agents handle that.
      </p>

      <h2 id="how-to-choose">How to choose in five minutes</h2>
      <ol>
        <li>Decide what you need at the end: a spreadsheet, a contactable shortlist, or messages going out.</li>
        <li>Count how many businesses you really need a month. A freelancer pitching 20 a week needs far fewer than a data team.</li>
        <li>Check where emails come from, and whether you can see the source. Public business addresses are easier to justify than guessed ones.</li>
        <li>Run one real search in your niche and city in a free tier or trial, and count how many results you could actually contact.</li>
      </ol>

      <CtaBox title="Try Locenti on your own niche and city" text={`See how many businesses near you publish an email, and read where each one came from. ${trialDays()}-day free trial, no card needed.`} />

      <h2 id="sources">Sources</h2>
      <ul>
        <li>{src("https://outscraper.com/pricing/", "Outscraper pricing")} and {src("https://outscraper.com/google-maps-scraper/", "Google Maps Scraper page")}</li>
        <li>{src("https://apify.com/pricing", "Apify pricing")}</li>
        <li>
          {src("https://d7leadfinder.com/auth/choose-plan/", "D7 Lead Finder plans")} and {src("https://help.d7leadfinder.com/en-us/article/what-data-is-included-zu0ouj/", "what data is included")}
        </li>
        <li>{src("https://notiq.io/pricing", "NotiQ pricing")}</li>
        <li>
          Locenti: <Link href="/#pricing">pricing</Link> and <Link href={resource("B").path}>how a search works</Link>
        </li>
      </ul>
      <p className="text-sm text-slate">All checked on {CHECKED}. Spotted something out of date? Email hello@locenti.com and we&apos;ll correct it.</p>

      <NextReading ids={["B", "D"]} />
    </ArticleShell>
  );
}
