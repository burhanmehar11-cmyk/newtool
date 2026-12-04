# SEO plan and editorial queue

Status (4 December 2026): Week 1 shipped: A (homepage section), B /google-maps-scraper, C /google-maps-lead-generation-tools, D /guides/find-businesses-without-websites, plus /guides. Pages are listed in lib/resources.ts (sitemap, /guides, footer and llms.txt read it). E–N below are briefs, not published. Add each new page to lib/resources.ts only when it ships, and link it from earlier pages (D → E is waiting for E).

---

# Locenti organic search plan and Claude implementation brief

**Prepared for Burhan Javed · 3 December 2026**  
**Market assumption** English-language searches, with the United States as the first measurement market. Freelancers and small agencies selling services to local businesses are the initial audience. Keep the pages useful internationally. Treat the six-week schedule as a publishing sequence, not a ranking forecast.

## What to build first

Start with three destinations. Someone searching **Google Maps scraper** wants to know what they can get out of a search. Someone searching **best Google Maps lead generation tools** wants help choosing between products. Someone searching **how to find businesses without websites** already has a service to sell and needs a way to qualify prospects. Each should land on a different page, see a concrete example, and reach the actual Locenti workflow in one click.

The most useful original asset would be a small, dated field test. Run the same city-and-category query through Locenti and a few tools the team can access. Show how many unique listings include a website, a public business email or a phone, what each tool charged, and where a freelancer still has to do research. A table with missing fields and honest denominators is more persuasive than another long list of tool names.

## What the research showed

| Search or group | Evidence reviewed | Publishing decision |
|---|---|---|
| google maps scraper | Chrome-Stats reports approximately **2,400 monthly US Google web searches**. Outscraper serves this intent with a product page showing outputs, export options and an entry offer. | Highest measured priority among the directly comparable local Maps terms. Create a page with actual sample output, a clear source explanation and a route into the product. |
| google maps extractor | The same US table reports **260 monthly searches**. These are web figures in a store-research interface. Its store scores and advertising competition are separate metrics. | Assign this wording, “Google Maps lead scraper” and “Google Maps data extractor” to the same page as “Google Maps scraper.” |
| best Google Maps lead generation tools · best Google Maps scraper | NotiQ’s page has 30 entries, category filters, trial and outreach filters, and links to alternatives and individual comparisons. LocalPipe publishes a comparison focused on owner contact data. | Build one buyer’s guide. Use fewer tools, dated sources, transparent trade-offs and real output where available. |
| free Google Maps scraper | Both free-tier product pages and editorial comparisons surface. The reader wants to know what can actually be used, exported or kept during free access. | Address free access on the main page first. Expand only if there is enough independently verified information for a separate free-offer comparison. |
| find businesses without websites · web design leads | FindLeadly has a commercial web-design page and Hygo offers a dedicated find-businesses tool. The search results distinguish discovery from checking whether a prospect actually needs a site. | Publish a practical verification guide, then a web-design service page covering redesign and booking problems too. |
| Google Maps email extractor · find business emails from Google Maps | Current comparison articles explicitly discuss how emails are found after discovering a listing. Locenti’s public homepage describes looking at businesses’ public websites. | Put the email-source walkthrough on its own URL. Show public company inbox, attributable named address and missing result as different outcomes. |
| Outscraper alternatives · export Google Maps results to Excel | Alternative lists and task-specific export walkthroughs appear for these queries. | Give the alternatives search a buyer’s shortlist and the export search a tested spreadsheet walkthrough. |
| lead generator · business lead generator · local business lead finder | Generic lead-generation queries include many kinds of software. Local search results feature city-and-category tools for business prospecting. | Start with the homepage for local business lead finder and local lead generator. Defer the generic unqualified term until Search Console shows it brings the intended audience. |
| AI lead generation tool | RankDude reports **1,000 worldwide monthly searches**, with 39% in the US, based on a Google Ads 12-month average in its October report. This is a different geography and source from the Maps figures. | Later opportunity if search queries and activated users justify it. Do not label all Locenti pages “AI lead generator.” |
| how to get social media management clients | Search results include freelancer guides about finding local businesses, checking public signals and writing a relevant first message. | Burhan’s seven years in social media marketing give this article a first-person angle if he supplies or reviews the examples. |

The figures above are publisher estimates. The two Maps figures are comparable with one another. Other entries have observed search-result evidence but no verified monthly volume in this research. Their priority reflects relevance to Locenti, what the searcher wants to do and what evidence the team can produce. These searches do not establish a universal Google rank for NotiQ. Write **scraper** in editorial copy. Track “scrapper” and “leads generator” as possible query variants without creating typo pages.

## Locenti audit and messaging decisions

Direct checks on 3 December returned HTTP 200 for the homepage, robots file and XML sitemap. The sitemap listed the homepage and four legal pages. The conventional /blog route returned 404. The homepage navigation already links product, agency and pricing sections, and its trial links use /sign-up. A sitemap inventory alone cannot establish which URLs Google has indexed. Check the app router and Search Console before deciding final paths. [Homepage](https://locenti.com/) · [Sitemap](https://locenti.com/sitemap.xml) · [Robots](https://locenti.com/robots.txt)

The live homepage describes Maps discovery, research on public business websites, source-backed Opportunity Briefs, AI email drafts, user approval, Gmail sending and CSV import/export. Its sample campaign is labeled fictional. Its pricing copy advertises a **14-day free trial with no card required**. Burhan’s launch copy describes free early access. Resolve the offer against the live signup experience and configuration, then reuse one CTA and offer description. “Try Locenti” works while the offer is being reconciled. Product preview numbers must retain their sample label.

Verify named owner identification, personal versus business email, phone availability, available columns, no-website filters, CSV plan limits and pricing in the working app before promising them. Explain Locenti’s real discovery and enrichment method on scraper-intent pages. If it uses a provider/API, name the documented source accurately and teach buyers how it differs from an extractor. Do not describe Locenti as crawling Google Maps or guarantee that a listing has an owner’s email.

## Six-week keyword and URL plan

IDs make the link targets unambiguous. Proposed paths can follow an equivalent existing convention in the repository. Existing pages that already satisfy an intent should be improved in place.

| Week / ID | Primary query → related wording | Proposed URL and page title | What Claude should write or build |
|---|---|---|---|
| 1 · A | local business lead finder → local lead generator, business lead generator | / · Improve the existing homepage | Keep the brand positioning. Add a concise local lead finder section, one example search, and links to B, C and D. Preserve the current conversion path. |
| 1 · B | google maps scraper → google maps extractor, Google Maps lead scraper | /google-maps-scraper · Google Maps Scraper for Local Business Leads | Explain what a search returns. Show a redacted result with columns and sources, a missing field, how to try it and what export is supported. End with “Compare lead generation tools” → C. |
| 1 · C | best Google Maps lead generation tools → best Google Maps scrapers, local lead generation tools | /google-maps-lead-generation-tools · Google Maps Lead Generation Tools Compared for Freelancers | Start with Locenti, Outscraper, Apify, D7 Lead Finder and NotiQ. Group by job. Compare offer, setup, evidence for contact fields, export and next step. Disclose Locenti publishes the guide. Link to B and D. |
| 1 · D | how to find businesses without websites → find local businesses that need a website | /guides/find-businesses-without-websites · How to Find Local Businesses Without a Website | Walk through one niche and city. Check the Maps listing, business-name search and whether a social profile or booking domain is the main site. Show one false positive and a shortlist template. Link to E. If E is pending, link to A and add E on release. |
| 2 · E | web design leads → website design leads, web developer lead generation | /for/web-designers · Find Web Design Leads Among Local Businesses | Show three different opportunities: missing website, broken booking flow, mobile usability issue. Pair each with a concrete observation and opening question. Link to D and J. |
| 2 · F | how to get leads from Google Maps → Google Maps lead generation step by step | /guides/get-leads-from-google-maps · How to Get Local Business Leads From Google Maps | Use one search from niche selection through a five-row shortlist. Include a poor-fit row and why to discard it. Finish with the first approved draft or a manual equivalent. Link to B, G. |
| 2 · G | Google Maps email extractor → find business emails from Google Maps | /guides/find-business-emails-from-google-maps · How to Find Business Emails After a Google Maps Search | Map listing → business website → contact page → attribution. Demonstrate a generic inbox, a named professional address and no email. Include source and date columns. Link to B, I. |
| 3 · H | export Google Maps search results to Excel → Google Maps to CSV, Google Maps to Google Sheets | /guides/export-google-maps-results-to-excel · How to Put Local Business Search Results Into Excel | Distinguish a saved personal list from business search results. Demonstrate a confirmed export path and opening the CSV in Excel or Sheets. Include a small downloadable CSV with fictional data and a sample label. Link to B and F. |
| 3 · I | how to find a business owner's email → find a small business owner’s contact details | /guides/find-business-owner-email · How to Find a Local Business Owner’s Published Work Email | Start with a business name, check its own team and contact pages, and document why the address belongs to the person. Show the fallback to a public business channel when attribution is unavailable. Link to G and F. |
| 4 · J | cold email for web design services → web design cold email template | /guides/web-design-cold-email · Three Web Design Cold Emails Based on Real Website Problems | Draft a short first message for each problem in E. Annotate the observed fact, relevant offer and one question. Show how to remove a speculative claim. Link to E and D. |
| 4 · K | how to get social media management clients → find local social media marketing clients | /guides/get-social-media-management-clients · How to Find Local Social Media Management Clients | Use Burhan’s freelancer perspective. Show one local business search, a three-point public profile review and one sample first message. Use first-person anecdotes only when Burhan confirms them. Link to A and F. |
| 5 · L | Outscraper alternatives → alternative to Outscraper for local leads | /compare/outscraper-alternatives · Outscraper Alternatives for Finding Local Clients | Explain why an API buyer, a spreadsheet user and a freelancer preparing a pitch could make different choices. Compare at least three genuine alternatives and acknowledge where Outscraper is a fit. Link to C and B. |
| 5 · M | Google Maps lead data quality → Google Maps leads with emails benchmark | /research/local-lead-data-quality · What One Local Business Search Actually Returned | Original field test. Publish only after a real run. Show denominators, date, method, limitations, anonymized sample and what was unavailable. Link from C, B and G. If a run is unavailable, ship another ready page and keep this unpublished. |
| 6 · N | free Google Maps scraper → free Google Maps lead extractor | /guides/free-google-maps-scrapers · Free Google Maps Scrapers Compared by What You Can Export | Conditional expansion. Verify free plan versus time-limited trial, record allowance, export and additional email costs for each vendor. Split from B/C only when this answers a distinct free-budget decision. Otherwise keep a section in C. |

**Count:** one existing homepage update and up to thirteen new pages. B, C and D are the first three new URLs. M requires actual test results. N requires a distinct buying question. Each topic has one primary URL, even if the same phrase appears naturally elsewhere.

## First three pages ready to brief

### B · Google Maps scraper

**Suggested SEO title:** Google Maps Scraper for Local Business Leads | Locenti  
**Suggested meta description:** See which business details a Google Maps search can uncover, where public emails come from, and how to turn a local search into a shortlist with Locenti.

Open with the buyer’s question, “If I search for dentists in one city, what information will I actually get?” Show a redacted example above the first long explanation. Suggested sections in order: what appears in the listing, what requires website research, what may be missing, how to repeat the example, and when another tool fits better. If the shipped product is an API-based finder, use “Looking for a Google Maps scraper?” as the H1 opener and explain the implementation immediately. Keep the slug and intent. Primary CTA goes to the working signup. Secondary link goes to C.

### C · Google Maps lead generation tools

**Suggested SEO title:** Best Google Maps Lead Generation Tools for Freelancers | Locenti  
**Suggested meta description:** Compare Google Maps lead tools by public contact data, export options, pricing model and how much work it takes to prepare a relevant first email.

Above the fold, let the reader choose a job: export listings, find public contacts or prepare outreach. The main table should show tool, suitable user, unit billed, free access, contact source, export, outreach and last checked. Use one row per tool. Detail whose data was observed in a real test and which descriptions came from vendor documentation. Include a genuine reason to choose a competitor. Give the comparison a named reviewer only after review. A date belongs on the page when the pricing and features were actually checked. Add M when its evidence exists.

### D · Businesses without websites

**Suggested SEO title:** How to Find Local Businesses Without a Website | Locenti  
**Suggested meta description:** Find local businesses with no website listed, check which ones really need a site, and build a shortlist for your next web design pitch.

Use a plausible example such as independent salons in one city. Label invented examples clearly. Show a missing website field, then a business-name search that reveals an existing booking site. Give a reusable worksheet with business, listing URL, site found elsewhere, evidence, date checked, business contact and next action. If Locenti only surfaces leads with a website or email, use a manual discovery example and introduce Locenti only where its workflow fits. Make the article useful even to someone who never signs up.

## Evidence that makes the pages worth publishing

Use an authorized test workspace and a fixed query such as “independent dentists in Austin, Texas.” Record date, location, search string, tool, settings, plan and any pre-existing credits. For each accessible tool evaluate up to the first 25 returned records in displayed order. Keep the raw total and deduplicated sample size separate. Record whether the business has a website, a public business email, an attributable named work email, a published business phone and a usable exported record. For a common-record comparison, take the intersection and report its size. Different tools can return different businesses.

Give each metric its denominator. “Businesses with a public email / unique businesses examined” answers a different question from “businesses with an email / businesses with a website.” List actual spend and billing unit separately. Use “not tested” for inaccessible tools and “not documented” for missing vendor facts. Attribute published claims, avoid inferring deliverability from format, and do not send email as part of this test. Publish aggregate counts, redacted screenshots, and illustrative rows. Keep the fictional homepage figures out of the evidence table. Link the resulting study back to the comparison page so readers can check the method.

## Claude build and publishing instructions

1. Inspect the existing routes, CMS or content files, layout, pricing source, analytics and navigation. Map each brief to an existing owner URL or a new route. Preserve the current framework, homepage design and signup flow.
2. Choose the smallest existing content mechanism that supports a guide, a use-case page and a comparison table. Add an accessible, indexable guides listing, reachable from the homepage or footer. Show only published entries. Keep comparisons usable on mobile and make the full table readable without a client-side filter.
3. Every published URL needs useful initial HTML, a descriptive title and H1, a unique meta description, a self-referencing absolute canonical and crawlable internal links. Use actual published/updated dates and an honest byline. Reuse applicable structured-data conventions such as Article for genuine articles and BreadcrumbList for visible breadcrumbs. Keep draft URLs outside the production sitemap and public navigation.
4. Add only canonical public pages to the existing sitemap. Preserve existing legal URLs and private route exclusions. Update last-modified dates when substantive content changes. Check staging and production separately for accidental noindex or wrong-domain canonicals.
5. Give each page one product action matched to its intent. Use the existing signup route for buyer pages, a checklist/sample download for tutorials when provided, and a relevant next reading link. Keep the real mint Locenti identity and existing components. Screenshots must show actual features or be labeled as illustrations.
6. Run the normal build and relevant checks. Inspect the rendered HTML, HTTP status, mobile layout, sample files, internal links, sitemap inclusion, canonical and CTA for each released page. No empty cards that link to later weeks. Before handoff list changed files, URLs ready to deploy, evidence still needed and any claims removed during verification.
7. Use the existing release process. Once live, inspect the initial URLs in Search Console, submit the updated sitemap and record release dates. Publishing is complete when readers can reach the page and its next action works.

## Distribution beyond locenti.com

For each substantial release, create a distinct piece that stands on its own. The canonical long-form version belongs on Locenti. Burhan can post an original LinkedIn breakdown of the false-positive website example, pitch the anonymized benchmark to a web-design newsletter, or answer an existing community question with the actual checklist where relevant and allowed. Link to the underlying evidence when it adds value. Track referred visits and activated users. Avoid duplicating the same article across domains or posting to communities simply to place a link.

## Measurement and editorial decisions

Before launch, record the last 28 days of available Search Console clicks, impressions, CTR and average position for US English-language target queries where identifiable; filter by US and classify English queries manually. Capture the existing organic landing, signup and first successful search baselines using the analytics already installed. New sites may have little data. Separate branded queries such as “Locenti” from discovery terms. Keep acquisition cohort, country and date range visible.

After launch, check technical indexing promptly. Each week track landing URL, query cluster, impressions, clicks, organic entry sessions, completed signups and first successful lead searches. Use organic sessions as the signup-rate denominator, and new signups from those sessions as the activation-rate denominator. Reuse current event names. If events are missing, instrument real success callbacks and avoid sending contact details or full prospect queries into analytics. Search Console query metrics and product conversion data can be compared by landing page, not reliably joined per searcher.

At 28 and 56 days, compare equal periods and record how long each page has been live. If impressions grow but few people click, inspect the actual query, search result layout and title. If readers arrive but never try the product, improve the example or next action. If two URLs repeatedly surface for the same queries, review whether they answer distinct jobs before merging. Expand the query families producing activated users. Refresh comparison claims when vendors change terms.

For a fuller demand ranking, batch the primary queries and variants into Google Keyword Planner with US, English, Google and the latest 12 complete months. Save keyword, geography, period, average monthly searches and monthly trend. Keep ranges as ranges and close variants together. Google Ads competition measures advertiser activity. Evaluate organic competition separately by the ranking pages’ intent, evidence, and strength. Run other target countries separately if acquisition data supports them. [Google Keyword Planner](https://support.google.com/google-ads/answer/7337243)

## Copy this into Claude Code with this file attached

> Work in the existing Locenti repository. Read the attached plan, inspect the actual marketing routes and product workflow, and implement Week 1 now. Improve the existing homepage and build B, C and D with full copy, internal links, real evidence or explicitly labeled examples, metadata, sitemap integration and working CTAs. Use the first-three-page briefs. Check current offer details and competitor facts at their sources. When a feature, price or field is unconfirmed, narrow the claim or label the evidence gap. Keep the rest of the six-week queue as editorial briefs. Do not publish placeholders. Run the repository’s build and check each new URL on mobile and in rendered HTML. Return the implementation summary, preview paths, verified facts and remaining dependencies. For each later batch, use the same acceptance criteria and add backlinks from earlier pages.

## Research links

- Demand estimates and scope: [Chrome-Stats US web search estimates](https://chrome-stats.com/keyword?country=us&q=google+maps&store=play) · [RankDude October AI lead generation report](https://rankdude.ai/statistics/ai-lead-generation).
- Competitive page formats: [NotiQ comparison directory](https://notiq.io/google-maps-lead-generation-tools) · [Outscraper product page](https://outscraper.com/google-maps-scraper/) · [Apify comparison](https://blog.apify.com/best-google-maps-scrapers/) · [LocalPipe comparison and methodology](https://www.localpipe.io/blog/google-maps-scraping-tools-compared-lead-gen).
- Search-intent examples: [Web design leads](https://findleadly.com/web-design-leads) · [No-website finder](https://hygo.ai/tools/businesses-without-websites) · [Business email discovery](https://localprospects.ai/blog/how-to-get-emails-from-google-maps-businesses) · [Excel walkthrough](https://www.leadspaw.com/guides/export-google-maps-to-excel) · [Outscraper alternatives](https://www.leadatlasapp.com/blog/outscraper-alternatives) · [Social media management clients](https://rationalgo.ai/resources/outreach/get-social-media-management-clients).
- Editorial principles: [Google guidance on reviews](https://developers.google.com/search/docs/specialty/ecommerce/write-high-quality-reviews) · [People-first content](https://developers.google.com/search/docs/fundamentals/creating-helpful-content) · [Google Search spam policies](https://developers.google.com/search/docs/essentials/spam-policies).
