import Link from "next/link";
import { LuChevronLeft, LuChevronRight } from "react-icons/lu";

import { cn } from "@/lib/utils";

type PageItem = number | "gap";

// Always shows first, last and the pages either side of the current one:
// 1 2 3 4 5 6 7  |  1 … 4 5 6 … 12  |  1 2 3 4 5 … 12
export function pageRange(current: number, total: number): PageItem[] {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);

  const start = Math.max(2, Math.min(current - 1, total - 4));
  const end = Math.min(total - 1, Math.max(current + 1, 5));
  const middle = Array.from({ length: end - start + 1 }, (_, i) => start + i);

  return [1, ...(start > 2 ? ["gap" as const] : []), ...middle, ...(end < total - 1 ? ["gap" as const] : []), total];
}

const circle = "flex size-10 items-center justify-center rounded-full text-xs font-medium transition-colors duration-300";
// Diagonal hatching from the design's "More stories" placeholders
const hatched =
  "bg-[repeating-linear-gradient(135deg,#F7F3EF_0_4px,#FFFFFF_4px_8px)] text-[#1E0D01]/60 ring-1 ring-black/5 hover:bg-none hover:bg-[#FDE6D6] hover:text-[#1E0D01]";

function Arrow({ href, direction }: { href: string | null; direction: "prev" | "next" }) {
  const Icon = direction === "prev" ? LuChevronLeft : LuChevronRight;

  if (!href) {
    return (
      <span aria-hidden className={cn(circle, "text-[#1E0D01]/20")}>
        <Icon className="h-4 w-4" />
      </span>
    );
  }
  return (
    <Link
      href={href}
      rel={direction}
      aria-label={direction === "prev" ? "Previous page" : "Next page"}
      className={cn(circle, hatched)}
    >
      <Icon className="h-4 w-4" />
    </Link>
  );
}

// Server component with plain links (no client JS): every page is a real URL search engines can crawl.
// `hrefFor(n)` builds each page's URL, so blog, categories and customer stories share this bar.
export function Pagination({
  page,
  pageCount,
  hrefFor,
  title,
  summary,
  label = "Pages",
}: {
  page: number;
  pageCount: number;
  hrefFor: (page: number) => string;
  title?: string; // e.g. "More stories"
  summary?: string; // e.g. "Page 2 of 5 · 48 articles"
  label?: string; // accessible name of the <nav>
}) {
  if (pageCount <= 1) return null;

  return (
    <nav
      aria-label={label}
      className="flex flex-col gap-5 rounded-3xl bg-white px-6 py-5 sm:flex-row sm:items-center sm:justify-between md:px-8"
    >
      <div>
        {title && <p className="font-heading text-lg font-medium text-[#1E0D01]">{title}</p>}
        <p className="mt-0.5 text-xs text-[#1E0D01]/60">{summary ?? `Page ${page} of ${pageCount}`}</p>
      </div>

      <ul className="flex flex-wrap items-center gap-2">
        <li>
          <Arrow href={page > 1 ? hrefFor(page - 1) : null} direction="prev" />
        </li>
        {pageRange(page, pageCount).map((item, i) =>
          item === "gap" ? (
            <li key={`gap-${i}`} aria-hidden className="px-1 text-xs text-[#1E0D01]/40">
              …
            </li>
          ) : (
            <li key={item}>
              {item === page ? (
                <span aria-current="page" className={cn(circle, "bg-primary text-white")}>
                  {String(item).padStart(2, "0")}
                </span>
              ) : (
                <Link href={hrefFor(item)} aria-label={`Page ${item}`} className={cn(circle, hatched)}>
                  {String(item).padStart(2, "0")}
                </Link>
              )}
            </li>
          )
        )}
        <li>
          <Arrow href={page < pageCount ? hrefFor(page + 1) : null} direction="next" />
        </li>
      </ul>
    </nav>
  );
}

// "2" → 2. Anything else ("02", "0", "abc", "1.5") → null, so each page has exactly one URL.
export function parsePageParam(raw: string) {
  return /^[1-9]\d*$/.test(raw) ? Number(raw) : null;
}
