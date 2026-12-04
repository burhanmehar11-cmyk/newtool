import Link from "next/link";
import { ArrowRight, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { articleJsonLd, jsonLdScript } from "@/lib/seo";
import { formatResourceDate, resource, type Resource } from "@/lib/resources";
import { cn } from "@/lib/utils";

/**
 * Layout for guides and buyer pages: visible breadcrumbs, H1, honest byline
 * with real dates, the article body, and matching Article/BreadcrumbList
 * structured data.
 */
export function ArticleShell({
  page,
  eyebrow,
  lede,
  crumbs,
  children,
  wide = false,
}: {
  page: Resource;
  eyebrow: string;
  lede: React.ReactNode;
  /** Breadcrumbs between Home and this page. */
  crumbs?: { name: string; path: string }[];
  children: React.ReactNode;
  /** Wider column for pages with big tables. */
  wide?: boolean;
}) {
  const trail = [...(crumbs ?? []), { name: page.short, path: page.path }];
  return (
    <article className={cn("container-page py-12 sm:py-16", wide ? "max-w-5xl" : "max-w-3xl")}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(articleJsonLd({ ...page, crumbs: trail })) }} />
      <nav aria-label="Breadcrumb" className="text-sm text-slate">
        <ol className="flex flex-wrap items-center gap-1">
          <li>
            <Link href="/" className="hover:text-ink">
              Home
            </Link>
          </li>
          {trail.map((c, i) => (
            <li key={c.path} className="flex items-center gap-1">
              <ChevronRight aria-hidden className="size-3.5" />
              {i === trail.length - 1 ? (
                <span aria-current="page" className="text-ink">
                  {c.name}
                </span>
              ) : (
                <Link href={c.path} className="hover:text-ink">
                  {c.name}
                </Link>
              )}
            </li>
          ))}
        </ol>
      </nav>
      <p className="eyebrow mt-8 text-green">{eyebrow}</p>
      <h1 className="mt-3 font-display text-[2rem] font-bold leading-tight tracking-tight text-ink sm:text-[2.6rem]">{page.title}</h1>
      <div className="mt-4 text-lg leading-8 text-slate">{lede}</div>
      <p className="mt-5 text-sm text-slate">
        By the Locenti team · Published {formatResourceDate(page.published)}
        {page.updated !== page.published ? ` · Updated ${formatResourceDate(page.updated)}` : ""}
      </p>
      <div className="article-body mt-10">{children}</div>
    </article>
  );
}

/** The page's one product action, matched to its intent. */
export function CtaBox({ title, text, href = "/sign-up", label = "Try Locenti free" }: { title: string; text: string; href?: string; label?: string }) {
  return (
    <aside className="not-prose my-10 rounded-2xl border border-line bg-surface p-6 sm:p-7">
      <p className="font-display text-xl font-semibold text-ink">{title}</p>
      <p className="mt-2 text-[15px] leading-7 text-slate">{text}</p>
      <Button asChild className="mt-4">
        <Link href={href} className="btn-link">
          {label} <ArrowRight aria-hidden />
        </Link>
      </Button>
    </aside>
  );
}

/** Next reading: links to other published pages by plan ID. */
export function NextReading({ ids, title = "Read next" }: { ids: string[]; title?: string }) {
  const pages = ids.map(resource);
  return (
    <nav aria-label={title} className="mt-14 border-t border-line pt-8">
      <p className="eyebrow text-slate">{title}</p>
      <ul className="mt-4 grid gap-3 sm:grid-cols-2">
        {pages.map((p) => (
          <li key={p.path}>
            <Link href={p.path} className="btn-link group block h-full rounded-xl border border-line bg-surface p-4 no-underline transition-colors hover:border-green/50">
              <span className="block font-semibold text-ink group-hover:text-green">{p.short}</span>
              <span className="mt-1 block text-sm leading-6 text-slate">{p.description}</span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

/** A table that scrolls sideways on phones instead of squashing. */
export function DataTable({ caption, head, rows, note }: { caption: string; head: string[]; rows: React.ReactNode[][]; note?: React.ReactNode }) {
  return (
    <figure className="my-8">
      <div className="overflow-x-auto rounded-xl border border-line">
        <table className="w-full min-w-[640px] border-collapse text-left text-sm">
          <caption className="sr-only">{caption}</caption>
          <thead className="bg-canvas">
            <tr>
              {head.map((h) => (
                <th key={h} scope="col" className="border-b border-line px-3 py-2.5 font-semibold text-ink">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r, i) => (
              <tr key={i} className="align-top odd:bg-surface even:bg-canvas/40">
                {r.map((c, j) =>
                  j === 0 ? (
                    <th key={j} scope="row" className="border-b border-line px-3 py-2.5 font-medium text-ink">
                      {c}
                    </th>
                  ) : (
                    <td key={j} className="border-b border-line px-3 py-2.5 text-slate">
                      {c}
                    </td>
                  ),
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {note ? <figcaption className="mt-2 text-xs leading-5 text-slate">{note}</figcaption> : null}
    </figure>
  );
}

/** A clearly labelled illustration or sample. */
export function SampleLabel({ children }: { children: React.ReactNode }) {
  return <p className="inline-flex rounded-full bg-warn-bg px-3 py-1 text-xs font-semibold text-warn-fg">{children}</p>;
}
