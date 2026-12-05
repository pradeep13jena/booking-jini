// DUMMY CONTENT for development and client demos. Not real articles.
// Loaded by scripts/seed-dummy-content.ts. Every ID starts with "dummy-" so
// `npm run seed:remove` can delete all of it before launch.

// Article body in a compact form; the seed script converts it to Portable Text
export type BodyNode = { p: string } | { h2: string } | { list: string[] } | { quote: string };

export type DummyPost = {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  publishedAt: string;
  categoryId: string;
  featured?: boolean;
  coverLabel: string;
  coverTone: "orange" | "peach";
  body: BodyNode[];
};

export const DUMMY_AUTHOR = { _id: "dummy-author-bookingjini", name: "Bookingjini Team", role: "Revenue team" };

export const DUMMY_CATEGORIES = [
  { _id: "dummy-category-marketing", title: "Marketing", slug: "marketing" },
  { _id: "dummy-category-revenue-quick-tips", title: "Revenue Quick Tips", slug: "revenue-quick-tips" },
  { _id: "dummy-category-hoteliers-guide", title: "Hotelier's Guide", slug: "hoteliers-guide" },
  { _id: "dummy-category-report", title: "Report", slug: "report" },
];

const [marketing, quickTips, guide, report] = DUMMY_CATEGORIES.map((c) => c._id);

export const DUMMY_POSTS: DummyPost[] = [
  {
    id: "dummy-post-static-rates",
    title: "Hotel Pricing Strategy: Why Static Rates Are Costing Your Hotel Revenue",
    slug: "hotel-pricing-strategy-static-rates",
    excerpt:
      "A room priced too low on a sold-out weekend is revenue you'll never recover. A room priced too high on a quiet weekday may never sell. Here's how dynamic pricing fixes both.",
    publishedAt: "2026-07-20T09:00:00Z",
    categoryId: marketing,
    featured: true,
    coverLabel: "Static rates",
    coverTone: "orange",
    body: [
      { p: "Most independent hotels still set one rate per season and leave it there. It feels safe. In practice it means selling cheap when demand is high and sitting empty when it is low." },
      { h2: "What a static rate really costs" },
      { p: "Every night has a different value. A festival weekend, a wedding season Saturday and a rainy Tuesday are not the same product, so they shouldn't carry the same price." },
      { list: ["Underpricing on peak nights gives away margin you can't win back.", "Overpricing on quiet nights leaves rooms unsold, and an empty room earns nothing.", "OTAs fill the gap, and take 15–25% commission for it."] },
      { h2: "How dynamic pricing fixes it" },
      { p: "Dynamic pricing moves your rate with demand: occupancy on the books, pickup pace, competitor rates and local events. You set the floor and ceiling; the system adjusts inside them." },
      { quote: "Price for the night you're selling, not the season you planned for." },
      { h2: "Where to start" },
      { list: ["Set a minimum and maximum rate for each room type.", "Review your next 30 days every morning for pickup.", "Raise rates once occupancy crosses a threshold you choose, e.g. 70%."] },
    ],
  },
  {
    id: "dummy-post-cut-ota-commission",
    title: "How One Hotel Cut OTA Commission Spend by 49% Without Reducing Bookings",
    slug: "cut-ota-commission-by-49-percent",
    excerpt: "A step-by-step look at how one property moved repeat guests to direct and kept its occupancy.",
    publishedAt: "2026-07-08T09:00:00Z",
    categoryId: marketing,
    featured: true,
    coverLabel: "−49%",
    coverTone: "orange",
    body: [
      { p: "This hotel was paying lakhs every month in OTA commission, and a large share of those bookings came from guests who had stayed before." },
      { h2: "The problem: paying commission on your own guests" },
      { p: "Repeat guests found the hotel on an OTA out of habit. The hotel paid commission on every one of those stays." },
      { h2: "What changed" },
      { list: ["A fast booking engine on the hotel's own website with a best-price promise.", "Payment links sent over WhatsApp for phone and walk-in enquiries.", "A thank-you email after each stay with a direct-booking offer for the next visit."] },
      { h2: "The result" },
      { p: "Within 90 days OTA commission fell by almost half while total bookings held steady. The OTAs still brought new guests; the hotel simply stopped paying them for returning ones." },
    ],
  },
  {
    id: "dummy-post-india-booking-channels-2025",
    title: "India's Top Online Booking Channels — 2025 Revealed",
    slug: "india-top-online-booking-channels-2025",
    excerpt: "Which OTAs and direct channels drove India's hotel bookings in 2025.",
    publishedAt: "2026-06-27T09:00:00Z",
    categoryId: report,
    featured: true,
    coverLabel: "2025",
    coverTone: "peach",
    body: [
      { p: "This dummy report summarises how bookings were split across channels for hotels on the platform in 2025. Replace it with the real report before launch." },
      { h2: "Key findings" },
      { list: ["OTAs remained the largest single source of first-time guests.", "Direct website bookings grew fastest among hotels that ran a best-price promise.", "Google Hotel Ads became a meaningful direct channel for city hotels."] },
      { h2: "What it means for your hotel" },
      { p: "Use OTAs for reach, but measure what each channel costs you after commission. The cheapest booking is the one that comes straight to you." },
    ],
  },
  {
    id: "dummy-post-value-creation",
    title: "Value Creation: Why Guests Don't Buy Hotel Rooms—They Buy Experiences",
    slug: "value-creation-guests-buy-experiences",
    excerpt: "Guests don't want “a room”. They want a relaxing weekend. Sell the experience, not the bed.",
    publishedAt: "2026-07-13T09:00:00Z",
    categoryId: marketing,
    coverLabel: "Value",
    coverTone: "orange",
    body: [
      { p: "Two hotels with identical rooms can charge very different rates. The difference is rarely the room. It's what the guest believes the stay will feel like." },
      { h2: "Sell the outcome" },
      { list: ["“Weekend escape with breakfast and late checkout” beats “Deluxe Room”.", "Show the pool, the view and the food, not just the bed.", "Bundle what guests already buy: airport pickup, dinner, spa."] },
      { p: "Packages also make price comparison harder, which protects your rate on OTAs." },
    ],
  },
  {
    id: "dummy-post-more-than-commission",
    title: "Why Hotels Lose More Than Commission When They Depend Too Much on OTAs",
    slug: "hotels-lose-more-than-commission-on-otas",
    excerpt: "OTAs are exceptional at filling rooms. But as your main strategy, the real cost goes far beyond commission.",
    publishedAt: "2026-07-08T08:00:00Z",
    categoryId: marketing,
    coverLabel: "OTA",
    coverTone: "orange",
    body: [
      { p: "Commission is the visible cost of OTA dependence. The hidden costs are bigger." },
      { h2: "The hidden costs" },
      { list: ["You don't own the guest relationship or their contact details.", "Ranking rules push you towards discounts and extra promotions.", "Your rate strategy is shaped by someone else's marketplace."] },
      { h2: "A healthier mix" },
      { p: "Keep OTAs for discovery. Then give every guest a reason to book direct next time." },
    ],
  },
  {
    id: "dummy-post-ai-that-acts",
    title: "The Future of Hospitality Isn't AI That Talks. It's AI That Acts.",
    slug: "future-of-hospitality-ai-that-acts",
    excerpt: "An AI that fills occupancy gaps, adjusts rates and drives direct bookings while your team focuses on guests.",
    publishedAt: "2026-07-08T07:00:00Z",
    categoryId: marketing,
    coverLabel: "AI",
    coverTone: "orange",
    body: [
      { p: "Chatbots answer questions. The bigger opportunity is AI that takes routine revenue actions for you." },
      { h2: "What “acting” looks like" },
      { list: ["Spotting low-occupancy dates early and suggesting a rate or offer.", "Keeping rates and inventory in sync across every channel.", "Following up with past guests at the right moment."] },
      { p: "Your team stays in control and approves the rules. The software does the repetitive work." },
    ],
  },
  {
    id: "dummy-post-demand-forecasting",
    title: "Hotel Demand Forecasting: How to Price for What Has Not Happened Yet",
    slug: "hotel-demand-forecasting",
    excerpt: "Every rate you set is a bet on the future. Here's how to make better bets.",
    publishedAt: "2026-07-07T09:00:00Z",
    categoryId: marketing,
    coverLabel: "Forecast",
    coverTone: "orange",
    body: [
      { p: "Forecasting doesn't need a data science team. It needs consistent data and a habit of checking it." },
      { h2: "Three signals to watch" },
      { list: ["Pickup: how many rooms were booked for a date in the last 7 days.", "Same time last year: where you stood at this point for the same date.", "Local events: festivals, exams, weddings and conferences."] },
      { p: "When pickup runs ahead of last year, raise rates early, before the cheap rooms are gone." },
    ],
  },
  {
    id: "dummy-post-data-foundation",
    title: "Data Is the Foundation: Why Information Management Determines Revenue Performance",
    slug: "data-is-the-foundation",
    excerpt: "The gap between top hotels and the rest is rarely strategy. It's almost always data.",
    publishedAt: "2026-07-07T08:00:00Z",
    categoryId: marketing,
    coverLabel: "Data",
    coverTone: "orange",
    body: [
      { p: "Pricing tools, forecasts and reports are only as good as the bookings data behind them." },
      { h2: "Get the basics right" },
      { list: ["Record the true source of every booking.", "Keep cancellations and no-shows in the same system as bookings.", "Review one dashboard daily instead of five spreadsheets weekly."] },
    ],
  },
  {
    id: "dummy-post-segment-guests",
    title: "Segment Your Guests, Boost Your Revenue",
    slug: "segment-your-guests",
    excerpt: "Every guest isn't the same, and your pricing shouldn't be either.",
    publishedAt: "2025-07-16T09:00:00Z",
    categoryId: quickTips,
    coverLabel: "Segments",
    coverTone: "peach",
    body: [
      { p: "Business travellers, families and couples book at different times and value different things." },
      { list: ["Business: books late, values location and flexibility.", "Families: book early, value space and breakfast.", "Couples: book weekends, value experience and privacy."] },
      { p: "Create one offer per segment instead of one discount for everyone." },
    ],
  },
  {
    id: "dummy-post-ota-mix",
    title: "Optimize Your OTA Strategy, Don't Fight It",
    slug: "optimize-your-ota-strategy",
    excerpt: "Use OTAs for reach, then move repeat guests to your own website.",
    publishedAt: "2025-07-16T08:00:00Z",
    categoryId: quickTips,
    coverLabel: "OTA mix",
    coverTone: "peach",
    body: [
      { p: "Leaving OTAs isn't the goal. Paying them only for guests you couldn't have reached yourself is." },
      { list: ["List on the 2–3 OTAs that bring new guests in your market.", "Keep rate parity, then add direct-only perks.", "Capture every guest's email at check-in."] },
    ],
  },
  {
    id: "dummy-post-last-minute",
    title: "Last-Minute Bookings: Fill Empty Rooms Without Discounting Your Brand",
    slug: "last-minute-bookings",
    excerpt: "Late demand is real demand. Price it smartly instead of dumping rates on the day.",
    publishedAt: "2025-07-15T09:00:00Z",
    categoryId: quickTips,
    coverLabel: "Last minute",
    coverTone: "peach",
    body: [
      { p: "Guests booking the same day often need a room urgently. That's not a reason to give the room away." },
      { list: ["Add value (breakfast, late checkout) instead of cutting the rate.", "Use mobile-only or member-only rates so public prices stay intact.", "Close out the cheapest room types first."] },
    ],
  },
  {
    id: "dummy-post-rate-parity",
    title: "Rate Parity: Why the Same Price Everywhere Still Matters",
    slug: "rate-parity-explained",
    excerpt: "Guests compare. Show the same price everywhere and here's why it matters.",
    publishedAt: "2025-07-14T09:00:00Z",
    categoryId: guide,
    coverLabel: "Parity",
    coverTone: "orange",
    body: [
      { p: "If your website is more expensive than an OTA, guests notice and book the OTA, and you pay commission." },
      { h2: "How to stay in parity" },
      { list: ["Update rates from one channel manager, never by hand on each OTA.", "Check your rates on metasearch weekly.", "Win direct with perks, not with a lower public price."] },
    ],
  },
  {
    id: "dummy-post-direct-booking-website",
    title: "Your Website Is Your Best Sales Channel. Here's How to Treat It Like One",
    slug: "website-best-sales-channel",
    excerpt: "Speed, a clear booking button and a price promise: the basics that win direct bookings.",
    publishedAt: "2025-07-10T09:00:00Z",
    categoryId: guide,
    coverLabel: "Website",
    coverTone: "peach",
    body: [
      { p: "Most guests check your website before they book anywhere. Make it easy for them to book right there." },
      { list: ["A booking button visible on every page, including mobile.", "A page that loads in under three seconds.", "A clear best-price promise next to the rate."] },
      { p: "Every booking your website wins is one you don't pay commission on." },
    ],
  },
];
