// Blog posts live at the site root (bookingjini.com/<slug>), so a post can't use a slug that a
// page, folder or redirect already owns: that page would win and the post would never show.
// Keep in step with the website:
//   - top-level folders in src/app/ (pages) and public/ (static files)
//   - redirect sources in src/lib/redirects/wordpress.ts (old WordPress pages)
export const RESERVED_POST_SLUGS: readonly string[] = [
  // Pages (src/app/)
  "about",
  "api",
  "blog",
  "cancellation-policy",
  "channel-manager",
  "contact",
  "customer-case-studies",
  "home",
  "host-pms",
  "platform",
  "pricing-page",
  "privacy-policy",
  "product",
  "refund-policy",
  "resources",
  "solutions-by-segment",
  "terms-conditions",
  "why-direct-booking",
  // Static file folders (public/)
  "company-logo",
  "company-marque",
  "products",
  "reusable",
  // Old WordPress URLs that redirect elsewhere (src/lib/redirects/wordpress.ts)
  "author",
  "category",
  "booking-engine",
  "jini-assist",
  "rate-shopper",
  "crm",
  "pms",
  "bookingjini-host",
  "get-started",
  // Next.js internals and common files
  "_next",
  "icon.png",
  "favicon.ico",
  "robots.txt",
  "sitemap.xml",
];
