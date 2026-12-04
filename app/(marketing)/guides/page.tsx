import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { formatResourceDate, RESOURCES } from "@/lib/resources";

export const metadata: Metadata = {
  title: "Guides for finding and pitching local business clients",
  description: "Practical guides for freelancers and agencies who sell to local businesses: Google Maps lead finding, comparing lead tools, and finding businesses without a website.",
  alternates: { canonical: "/guides" },
};

const KIND = { product: "How it works", comparison: "Buyer's guide", guide: "Guide" } as const;

export default function GuidesPage() {
  return (
    <div className="container-page max-w-4xl py-14 sm:py-20">
      <p className="eyebrow text-green">Guides</p>
      <h1 className="mt-3 font-display text-[2rem] font-bold leading-tight tracking-tight text-ink sm:text-[2.6rem]">Find and pitch local business clients</h1>
      <p className="mt-4 max-w-2xl text-lg leading-8 text-slate">
        Practical, tested steps for freelancers and small agencies: where local leads come from, what the tools really return, and how to qualify a business before you write to it.
      </p>
      <ul className="mt-10 grid gap-4">
        {RESOURCES.map((r) => (
          <li key={r.path}>
            <Link href={r.path} className="group block rounded-2xl border border-line bg-surface p-6 transition-colors hover:border-green/50">
              <span className="eyebrow text-slate">{KIND[r.kind]}</span>
              <span className="mt-2 block font-display text-xl font-semibold text-ink group-hover:text-green">{r.title}</span>
              <span className="mt-2 block text-[15px] leading-7 text-slate">{r.description}</span>
              <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-green">
                Read · updated {formatResourceDate(r.updated)} <ArrowRight aria-hidden className="size-4" />
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
