import "server-only";

import { createClient, type QueryParams } from "@sanity/client";

// Project ID and dataset are public identifiers, not secrets. Set them in .env.local.
const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET ?? "production";
// Only needed if the dataset is private. Server-only: never prefix it with NEXT_PUBLIC_.
const token = process.env.SANITY_API_READ_TOKEN;

// Pinned API date: Sanity changes behaviour by date, so results stay stable until we bump it
const apiVersion = "2026-10-01";

// Published content refreshes on the site within this many seconds of an edit in Studio
export const REVALIDATE_SECONDS = 60;

const client = projectId
  ? createClient({ projectId, dataset, apiVersion, token, useCdn: true, perspective: "published" })
  : null;

// Every Sanity read goes through here. Errors are rethrown (not turned into 404s),
// so a Sanity outage shows the error page instead of silently hiding content.
export async function sanityFetch<T>(query: string, params: QueryParams = {}): Promise<T> {
  if (!client) {
    throw new Error(
      "Sanity is not configured. Set NEXT_PUBLIC_SANITY_PROJECT_ID (and NEXT_PUBLIC_SANITY_DATASET) in .env.local."
    );
  }
  return client.fetch<T>(query, params, { next: { revalidate: REVALIDATE_SECONDS } });
}
