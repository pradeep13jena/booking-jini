// Old WordPress URLs (bookingjini.com before the move to Next.js + Sanity) and where they live now.
// Used by next.config.ts (301 redirects) and by studio/scripts/migrate-wordpress.ts (rewrites links
// inside migrated posts). Plain TypeScript only: both projects import this file.
//
// Blog posts keep their exact WordPress URL (/<slug>), so posts need no redirect. Only old pages
// that don't exist on the new site (product pages, category and author archives) are redirected.

// Every published WordPress post (95, captured 2026-12-20). Same URL on the new site: /<slug>
// (the migration script keeps the slug). Used to recognise links between posts.
export const WP_POST_SLUGS: readonly string[] = [
  "5-ai-trend-to-transform-hotel-distribution-in-2025",
  "7-effective-hotel-marketing-strategies-for-2025",
  "7-ways-to-ensure-the-success-of-your-overbooking-strategy-in-2024",
  "a-comprehensive-guide-choosing-the-right-channel-manager-for-hoteliers",
  "a-guide-to-hotel-property-management-systems-to-enhance-operational-efficiency",
  "add-on-services-in-online-booking-portals",
  "beyond-ratings-unveiling-the-best-hotel-management-software-for-enhanced-performance",
  "boost-hotel-revenue-with-seasonal-plans",
  "boost-your-ratings-10-smartest-way-to-asks-guest-for-review",
  "boosting-revenue-with-dynamic-pricing-on-online-booking-portals",
  "case-study-how-tripura-resorts-increased-direct-bookings-by-40-with-bookingjini",
  "choosing-the-right-hotel-name-a-key-to-success",
  "data-is-the-foundation-why-information-management-determines-revenue-performance",
  "decoding-average-length-of-stay-los-what-every-hotelier-should-know",
  "discovering-indias-local-charm-attractions-that-mesmerize-travelers",
  "embracing-local-art-and-culture-the-impact-on-hotel-partnerships",
  "enhancing-security-protecting-guest-data-with-hotel-property-management-systems",
  "free-ai-powered-hotel-booking-software-in-india-increase-your-direct-bookings",
  "from-booking-to-billing-how-booking-engine-streamlines-every-aspect-of-hotel-management",
  "from-check-in-to-check-out-maximizing-travel-efficiency-with-hotel-software",
  "from-check-in-to-check-out-the-comprehensive-functionality-of-hotel-property-management-systems",
  "from-concept-to-conversion-revolutionizing-digital-campaigns-for-hotels-with-ai-platforms",
  "from-wi-fi-to-wellness-why-listing-your-hotel-amenities-right-matters",
  "future-developments-whats-next-for-pms-and-its-role-in-shaping-the-future-of-hospitality-technology",
  "hotel-demand-forecasting-how-to-price-for-what-has-not-happened-yet",
  "hotel-pricing-strategy-dynamic-pricing",
  "hotel-room-nights-calculation-importance-for-hoteliers",
  "how-crm-seamlessly-fits-into-existing-hotel-systems-integration-and-compatibility",
  "how-do-i-increase-direct-bookings-for-my-hotel",
  "how-one-hotel-cut-ota-commission-spend-by-49-without-reducing-bookings",
  "how-to-leverage-hotel-rewards-for-free-stays-and-upgrades",
  "how-to-set-the-right-room-rates-based-on-demand",
  "how-to-use-dynamic-pricing-to-maximize-revenue",
  "in-pursuit-of-perfection-strategies-for-selecting-the-ultimate-hotel-management-software-in-india",
  "indias-top-online-booking-channels-2025-revealed",
  "innovative-rewards-unique-perks-of-hotel-loyalty-programs",
  "innovative-solutions-how-channel-manager-is-redefining-guest-experience-in-the-hospitality-sector",
  "master-the-art-of-last-minute-pricing",
  "maximizing-revenue-with-dynamic-pricing-strategies-in-booking-engines-leveraging-the-best-booking-engine-software",
  "maximizing-roi-strategies-for-getting-the-most-out-of-your-investment-in-rate-shopper",
  "meet-the-team-from-onboarding-hotels-to-leading-a-inr-1-crore-revenue-team-the-story-of-priyanka-patra",
  "must-have-features-in-your-hotel-booking-application-to-boost-direct-bookings",
  "optimize-your-ota-strategy-dont-fight-it",
  "quick-tip-rate-parity-what-why",
  "seamless-integration-the-compatibility-of-booking-engines-with-existing-hotel-management-systems",
  "seamless-integration-the-compatibility-of-booking-engines-with-existing-hotel-management-systems-2",
  "segment-your-guests-boost-your-revenue",
  "simplify-pricing-with-derived-rate-plans-on-online-booking-portals",
  "smart-email-marketing-strategies-to-boost-your-bookings",
  "social-media-marketing-strategy-for-hotels-in-2025",
  "strategies-to-improve-your-hotel-check-in-process",
  "the-best-application-for-hotel-booking-you-need-in-2025",
  "the-future-of-hospitality-ai-powered-solutions-revolutionizing-hotel-management",
  "the-future-of-hospitality-isnt-ai-that-talks-its-ai-that-acts",
  "the-game-changer-how-booking-engines-revolutionize-the-hospitality-industry-for-hoteliers",
  "the-importance-of-a-hotel-banner-on-online-booking-portals",
  "the-importance-of-a-promotional-slider-for-hotels-on-online-booking-portals",
  "the-importance-of-check-in-check-out-time-setup-for-hoteliers",
  "the-importance-of-hotel-terms-and-policies-on-online-booking-portals",
  "the-importance-of-online-payment-setup-for-hotels-on-booking-portals",
  "the-importance-of-payment-gateway-setup-for-hotels-on-online-booking-portals",
  "the-importance-of-rate-plan-setup-for-hotels-on-online-booking-portals",
  "the-importance-of-room-descriptions-for-hotels-on-online-booking-portals",
  "the-importance-of-seamless-urls-for-hotels-on-online-booking-portals",
  "the-importance-of-setting-up-a-hotel-logo-on-online-booking-platforms",
  "the-power-of-coupons-for-hotels-on-online-booking-portals",
  "the-power-of-hotel-images-why-the-right-photos-matter-on-online-booking-portals",
  "the-power-of-social-media-links-on-your-booking-platform",
  "the-psychology-behind-star-ratings-why-they-matter-for-your-hotels-success",
  "top-channel-manager-software-for-hotels-choose-the-best-solution-for-your-property",
  "top-channel-manager-software-for-hotels-choose-the-best-solution-for-your-property-2",
  "tracking-room-nights-and-revenue-from-otas-why-it-matters-for-hoteliers",
  "understanding-adr-average-daily-rate-and-its-importance-for-hoteliers",
  "understanding-hotel-booking-software-a-simple-guide-for-hoteliers",
  "understanding-hotel-revenue-how-its-calculated-why-it-matters",
  "unlocking-efficiency-exploring-the-features-and-benefits-of-channel-manager-for-hospitality-businesses",
  "user-experience-matters-navigating-the-interface-and-functionality-of-chatbot-in-hospitality",
  "value-creation-why-guests-dont-buy-hotel-rooms-they-buy-experiences",
  "what-is-an-ai-channel-manager-best-key-features-in-a-hotel-channel-manager",
  "what-is-dynamic-pricing-and-why-it-matters",
  "what-is-hotel-revenue-management",
  "what-to-expect-in-your-bookingjini-demo",
  "which-are-the-top-booking-engines-for-hotels-to-maximize-direct-bookings-and-revenue",
  "why-a-great-hotel-description-matters",
  "why-accurate-contact-information-is-essential-for-hotels",
  "why-accurate-room-details-matter-on-booking-portals",
  "why-adding-meta-search-links-to-a-booking-platform-is-essential",
  "why-confirmed-bookings-matter-for-hotels",
  "why-correct-room-occupancy-setup-matters-for-hotels-on-booking-portals",
  "why-google-maps-matters-for-hotels-on-booking-portals",
  "why-hotel-packages-matter-on-online-booking-platforms",
  "why-hotels-lose-more-than-commission-when-they-depend-too-much-on-otas",
  "why-promotions-matter-for-hotels-on-online-booking-platforms",
  "why-setting-up-hotel-financial-details-on-booking-portals-is-crucial",
  "why-tracking-abd-matters-for-hotels",
];

// Old WordPress pages that blog posts link to, mapped to their closest page on the new site.
// Keys are paths without slashes. Change a target here and both the redirect and the
// rewritten links follow on the next deploy / migration run.
export const WP_PAGE_REDIRECTS: Readonly<Record<string, string>> = {
  "booking-engine": "/platform?pillar=sell-direct#pillars",
  "jini-assist": "/platform?pillar=sell-direct#pillars",
  "rate-shopper": "/platform?pillar=sell-direct#pillars",
  crm: "/platform?pillar=retain#pillars",
  pms: "/host-pms",
  "bookingjini-host": "/host-pms",
  "get-started": "/contact",
};

// Old pages that exist at the same path on the new site: links are rewritten to the relative
// path, but no redirect is added (it would point at itself)
const WP_SAME_PATH_PAGES: readonly string[] = ["channel-manager"];

// WordPress category archive slugs that are flags, not topics (no category page on the new site)
const WP_FLAG_CATEGORIES = ["featured"];

// The old site's own domains. bookingjini.co is an older domain that posts still link to.
export const WP_HOSTS: readonly string[] = ["bookingjini.com", "www.bookingjini.com", "bookingjini.co", "www.bookingjini.co"];

// New path for an old WordPress path ("/booking-engine/" → "/platform?…"), or null if it isn't one
export function newPathForWordPressPath(pathname: string): string | null {
  const parts = pathname.split("/").filter(Boolean);
  if (parts.length === 1) {
    const [segment] = parts;
    if (WP_POST_SLUGS.includes(segment)) return `/${segment}`;
    if (segment in WP_PAGE_REDIRECTS) return WP_PAGE_REDIRECTS[segment];
    if (WP_SAME_PATH_PAGES.includes(segment)) return `/${segment}`;
  }
  if (parts.length === 2 && parts[0] === "blog" && WP_POST_SLUGS.includes(parts[1])) return `/${parts[1]}`;
  return null;
}

type Redirect = { source: string; destination: string; statusCode: 301 };

// 301 redirects for next.config.ts. Each source matches with or without a trailing slash.
export function wordpressRedirects(): Redirect[] {
  const to = (source: string, destination: string): Redirect => ({ source, destination, statusCode: 301 });
  return [
    // Posts used to be served at /blog/<slug> during development; send any such link to /<slug>.
    // /blog/page/N, /blog/category/… and /blog/search are real routes and are left alone.
    to("/blog/:slug((?!page$|category$|search$)[^/]+)", "/:slug"),
    ...Object.entries(WP_PAGE_REDIRECTS).map(([from, destination]) => to(`/${from}`, destination)),
    // Category archives: flag categories go to /blog; the rest keep their slug
    ...WP_FLAG_CATEGORIES.map((slug) => to(`/category/${slug}/:rest*`, "/blog")),
    to("/category/:slug/page/:page", "/blog/category/:slug/page/:page"),
    to("/category/:slug", "/blog/category/:slug"),
    // Author archives don't exist on the new site
    to("/author/:name*", "/blog"),
  ];
}
