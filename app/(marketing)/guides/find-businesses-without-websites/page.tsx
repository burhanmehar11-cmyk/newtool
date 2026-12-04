import type { Metadata } from "next";
import Link from "next/link";
import { Download } from "lucide-react";
import { ArticleShell, CtaBox, DataTable, NextReading, SampleLabel } from "@/components/marketing/articles/article-shell";
import { trialDays } from "@/lib/admin";
import { resource } from "@/lib/resources";

const page = resource("D");
const WORKSHEET = "/downloads/no-website-shortlist-template.csv";

export const metadata: Metadata = {
  title: { absolute: "How to Find Local Businesses Without a Website | Locenti" },
  description: "Find local businesses with no website listed, check which ones really need a site, and build a shortlist for your next web design pitch.",
  alternates: { canonical: page.path },
  openGraph: { type: "article", title: "How to Find Local Businesses Without a Website | Locenti", url: page.path },
};

export default function NoWebsiteGuidePage() {
  return (
    <ArticleShell
      page={page}
      eyebrow="Guide"
      crumbs={[{ name: "Guides", path: "/guides" }]}
      lede={
        <p>
          A Google Maps listing with no website looks like an easy web design lead. Often it isn&apos;t: the business has a site that never made it onto the listing, or runs everything through a booking page or Instagram. Here&apos;s how to find the real ones in about 15
          minutes per niche, with a free worksheet.
        </p>
      }
    >
      <p>
        We&apos;ll use <strong>independent hair salons in one city</strong> as the example. The method works for any business that serves local customers: barbers, cleaners, plumbers, tutors, restaurants. You need only Google Maps and a web search; no paid tools.
      </p>

      <h2 id="step-1">1. Search Google Maps for one niche in one city</h2>
      <p>
        Search a specific niche and place, such as “hair salon” near the area you want, and work down the results. For each listing, look at the details panel: if there&apos;s no <strong>Website</strong> link, note the business. Check a few signals while you&apos;re
        there:
      </p>
      <ul>
        <li>
          <strong>Recent reviews:</strong> a business with reviews from the last few months is open and has customers, so a website could matter to it.
        </li>
        <li>
          <strong>What&apos;s in the website field:</strong> sometimes it points to a Facebook page, an Instagram profile or a booking platform. That business has no website of its own, but it does have an online presence; note which.
        </li>
        <li>
          <strong>Photos and hours:</strong> a complete, well-kept listing suggests an owner who cares about being found.
        </li>
      </ul>

      <h2 id="step-2">2. Check whether it really has no website</h2>
      <p>This step is where most shortlists go wrong. Before you count a business as having no site:</p>
      <ol>
        <li>Search the exact business name plus the city. Look past the Maps result for a site on its own domain.</li>
        <li>Open its social profiles and check the link in the bio. Salons often link a booking page instead of a website.</li>
        <li>Search the name on the booking platforms popular in your area. A booking page is useful, but it isn&apos;t a website the business controls.</li>
      </ol>

      <h3 id="false-positive">A false positive, step by step</h3>
      <SampleLabel>Illustrative example · fictional businesses</SampleLabel>
      <DataTable
        caption="Three salons with no website on their Google Maps listing (fictional)"
        head={["Business", "Website on listing", "What the checks found", "Real lead?"]}
        rows={[
          ["Golden Shears Salon", "None", "No site in a name search; Instagram has no link in bio", "Yes: no website at all"],
          ["Studio Nine Hair", "None", "Instagram links to a page on a salon booking platform", "Maybe: has bookings, no site of its own"],
          ["Maple Barbers", "None", "Name search shows maplebarbers.example, never added to the listing", "No: already has a website"],
        ]}
        note="Maple Barbers is the false positive: the listing has no website, but the business does. Pitching them a website would land badly; telling them to add it to their listing could start a conversation instead."
      />

      <h2 id="step-3">3. Decide who actually needs a website</h2>
      <p>No website isn&apos;t automatically a need. Good signs:</p>
      <ul>
        <li>customers book or ask questions by phone or direct message, and the business could save time with a page that answers them</li>
        <li>competitors nearby have sites that rank above it for the same search</li>
        <li>it relies on one platform (a booking page or social profile) it doesn&apos;t control</li>
      </ul>
      <p>Weak signs: the business is closing, has very few recent reviews, or clearly gets all its work by word of mouth and says so.</p>

      <h2 id="step-4">4. Keep a shortlist you can trust</h2>
      <p>Write down what you checked and when, so you (or a teammate) don&apos;t re-check later and so your first message can mention something specific. Use these columns:</p>
      <DataTable
        caption="Shortlist worksheet columns"
        head={["Column", "What to write"]}
        rows={[
          ["Business", "Name as shown on the listing"],
          ["Listing URL", "The Google Maps link"],
          ["Website listed on Maps?", "Yes or no"],
          ["Site found elsewhere", "The URL you found, or “none”"],
          ["Evidence", "What you checked: name search, social bio, booking platform"],
          ["Date checked", "Things change; date your notes"],
          ["Business contact", "The public channel the business offers: listed phone, booking page message, or an email it publishes"],
          ["Needs a website?", "Yes, maybe or no, with the reason"],
          ["Next action", "Call, message, pitch, or drop"],
        ]}
      />
      <p>
        <a href={WORKSHEET} download className="btn-link inline-flex items-center gap-2 rounded-lg border border-line bg-surface px-4 py-2 font-semibold text-ink no-underline hover:border-green/50">
          <Download aria-hidden className="size-4" /> Download the worksheet (CSV, with three fictional sample rows)
        </a>
      </p>
      <p>It opens in Excel, Google Sheets or Numbers. Delete the sample rows before you start.</p>

      <h2 id="contact">How to reach a business with no website</h2>
      <p>
        A business without a website usually has no published email either, so use the channel it chose: the phone number on its listing, its booking page, or a direct message on the social profile it&apos;s active on. Mention what you noticed (for example, “clients
        can only book through Instagram”) and ask one question, rather than leading with a price.
      </p>

      <h2 id="locenti">Where Locenti fits</h2>
      <p>
        Locenti is built around businesses that publish an email on their own website, so it can find the address and draft a first message from what the site shows. That makes it a better fit for the next pitch on your list: businesses that <em>do</em> have a website,
        but an outdated one, no online booking, or a layout that breaks on phones.
      </p>
      <p>
        You can still use its Google Maps search for step 1: untick the Email and Website filters and the results include businesses with no website, so you can see them side by side with the rest (each business returned uses one of your monthly units). You
        can&apos;t save those as leads, though, because Locenti&apos;s research and email drafting read the business&apos;s website. Keep them in the worksheet instead. See <Link href={resource("B").path}>what a Locenti search returns</Link> for the details.
      </p>

      <CtaBox
        title="Find local businesses whose website needs work"
        text={`Search a niche and city, see which businesses publish an email, and draft a first message from what their site shows. ${trialDays()}-day free trial, no card needed.`}
      />

      <NextReading ids={["B", "C"]} />
    </ArticleShell>
  );
}
