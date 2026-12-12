import { cache } from "react";

import { sanityFetch } from "@/lib/sanity/client";
import { CASE_STUDY_PAGE_QUERY, CASE_STUDY_QUERY, CASE_STUDY_SLUGS_QUERY } from "@/lib/sanity/queries";
import type { CaseStudy, CaseStudyDetail, CaseStudyPage } from "./types";

// Customer story data access (server-only, via sanityFetch).

// Stories per page on /customer-case-studies and /customer-case-studies/page/N
export const CASE_STUDIES_PER_PAGE = 3;

// `page` is 1-based. A page past the end comes back with no items (callers 404 on it).
export const getCaseStudyPage = cache(async (page: number): Promise<CaseStudyPage> => {
  const start = (page - 1) * CASE_STUDIES_PER_PAGE;
  const { items, total } = await sanityFetch<{ items: CaseStudy[]; total: number }>(CASE_STUDY_PAGE_QUERY, {
    start,
    end: start + CASE_STUDIES_PER_PAGE,
  });
  return {
    items,
    total,
    page,
    pageCount: Math.max(1, Math.ceil(total / CASE_STUDIES_PER_PAGE)),
    perPage: CASE_STUDIES_PER_PAGE,
  };
});

export const getCaseStudySlugs = cache(() => sanityFetch<string[]>(CASE_STUDY_SLUGS_QUERY));

export const getCaseStudy = cache((slug: string) => sanityFetch<CaseStudyDetail | null>(CASE_STUDY_QUERY, { slug }));
