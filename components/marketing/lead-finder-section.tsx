import Link from "next/link";
import { ArrowRight, Globe, Mail, MapPin, Star } from "lucide-react";
import { resource } from "@/lib/resources";

/**
 * Homepage "local business lead finder" section: one example search, what it
 * returns, and links to the deeper pages (search plan A → B, C, D).
 */
export function LeadFinderSection() {
  const links = ["B", "C", "D"].map(resource);
  return (
    <section id="lead-finder" aria-labelledby="lead-finder-title" className="border-t border-line bg-canvas py-20 sm:py-24">
      <div className="container-page grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:items-center">
        <div>
          <p className="eyebrow text-green">Local business lead finder</p>
          <h2 id="lead-finder-title" className="mt-3 font-display text-3xl font-bold leading-tight tracking-tight text-ink sm:text-4xl">
            Type a business and a city. Get businesses you can actually contact.
          </h2>
          <p className="mt-4 text-[16px] leading-7 text-slate">
            Locenti searches Google Maps through Google&apos;s official Places API, then reads each business&apos;s own website for a public email. By default you only see businesses that publish one, each with the page it came from.
          </p>
          <ul className="mt-6 space-y-2">
            {links.map((r) => (
              <li key={r.path}>
                <Link href={r.path} className="group inline-flex items-center gap-1.5 text-[15px] font-semibold text-green hover:underline">
                  {r.short} <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-0.5" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <figure className="rounded-2xl border border-line bg-surface p-5 shadow-card sm:p-6">
          <div className="flex flex-wrap items-center gap-2 rounded-xl bg-canvas px-4 py-3 text-sm text-ink">
            <MapPin aria-hidden className="size-4 text-green" /> <strong>dentists</strong> in <strong>Austin, Texas</strong>
            <span className="ml-auto rounded-full bg-mint-soft px-2.5 py-0.5 text-xs font-semibold text-green">Must have: email</span>
          </div>
          <ul className="mt-4 divide-y divide-line text-sm">
            {[
              { name: "Lakeview Family Dental", meta: "Dentist · 4.8 (214)", email: "hello@lakeviewdental.example", kind: "role address · contact page" },
              { name: "Barton Creek Smiles", meta: "Cosmetic dentist · 4.6 (98)", email: "dr.ruiz@bartoncreeksmiles.example", kind: "named address · team page" },
            ].map((r) => (
              <li key={r.name} className="py-3">
                <p className="font-semibold text-ink">{r.name}</p>
                <p className="mt-0.5 flex items-center gap-1.5 text-slate">
                  <Star aria-hidden className="size-3.5" /> {r.meta} <Globe aria-hidden className="ml-2 size-3.5" /> website
                </p>
                <p className="mt-1 flex flex-wrap items-center gap-1.5 text-slate">
                  <Mail aria-hidden className="size-3.5 text-green" /> <span className="font-mono text-ink">{r.email}</span> <span className="text-xs">({r.kind})</span>
                </p>
              </li>
            ))}
          </ul>
          <figcaption className="mt-3 text-xs leading-5 text-slate">Illustrative example with fictional businesses. Businesses with no website or no published email are left out and counted under the results.</figcaption>
        </figure>
      </div>
    </section>
  );
}
