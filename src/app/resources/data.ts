import type { IconType } from "react-icons";
import {
  LuBookOpen,
  LuCalculator,
  LuChartColumn,
  LuCircleCheck,
  LuCircleHelp,
  LuCode,
  LuFileText,
  LuListChecks,
  LuMessageSquare,
  LuPlay,
  LuTrendingUp,
} from "react-icons/lu";

// Static copy for the Resources page. Blog posts are NOT here: they come from
// Sanity via src/lib/content/posts.ts.
// `#` hrefs marked TODO point at pages that don't exist yet.

export const HERO_LINKS: { label: string; href: string }[] = [
  { label: "Blog", href: "#blog" },
  { label: "Free tools", href: "#tools" },
  { label: "Revenue series", href: "#series" },
  { label: "Hotel metrics", href: "#metrics" },
  { label: "Guides & reports", href: "#guides" },
  { label: "Customer stories", href: "#stories" },
  { label: "Help centre", href: "#help" },
];

export type Tool = {
  icon: IconType;
  tag: string;
  title: string;
  description: string;
  cta: { label: string; href: string };
};

export const TOOLS: Tool[] = [
  {
    icon: LuCalculator,
    tag: "Calculator",
    title: "Commission calculator",
    description: "See how much you pay OTAs every year, and how much you could keep.",
    cta: { label: "Open calculator", href: "/#commission-calculator" },
  },
  {
    icon: LuTrendingUp,
    tag: "Calculator",
    title: "Savings & ROI calculator",
    description: "Compare what you'd save on commission with what Bookingjini costs.",
    cta: { label: "Calculate savings", href: "/pricing-page#roi" },
  },
  {
    icon: LuCircleCheck,
    tag: "20 minutes",
    title: "Free revenue check",
    description: "A 20-minute review of your rates, channels and direct-booking share.",
    cta: { label: "Book my check", href: "/contact" },
  },
  {
    icon: LuFileText,
    tag: "Reference",
    title: "Hotel metrics cheat sheet",
    description: "ADR, RevPAR, LOS and more, with the formula for each.",
    cta: { label: "View cheat sheet", href: "#metrics" },
  },
];

export type SeriesWeek = { week: number; title: string; href?: string };

// A week with an href is published; the rest show "Coming soon"
export const REVENUE_SERIES = {
  title: "The Revenue Management Series",
  description:
    "A free 16-week course for hoteliers. One short lesson a week on how pricing, demand and channels really work, from the Bookingjini revenue team.",
  totalWeeks: 16,
  cta: { label: "Get each lesson by email", href: "#newsletter" },
  weeks: [
    { week: 1, title: "[Week 1 title]" }, // TODO: real title + href once published
    { week: 2, title: "The Economics Behind Every Hotel Booking Decision", href: "#" }, // TODO: article URL
    { week: 3, title: "[Week 3 title]" },
    { week: 4, title: "[Week 4 title]" },
  ] satisfies SeriesWeek[],
};

export type Metric = { name: string; description: string; formula: string };

// Two columns of four, as in the design
export const METRICS: [Metric[], Metric[]] = [
  [
    { name: "Occupancy", description: "How full your hotel is.", formula: "Rooms sold ÷ Rooms available × 100" },
    { name: "ADR", description: "Average Daily Rate: what each sold room earns.", formula: "Room revenue ÷ Rooms sold" },
    { name: "RevPAR", description: "Revenue per available room. Also ADR × Occupancy.", formula: "Room revenue ÷ Rooms available" },
    { name: "Room nights", description: "The basic unit of hotel demand.", formula: "Rooms booked × Nights stayed" },
  ],
  [
    { name: "LOS", description: "Average Length of Stay per booking.", formula: "Total room nights ÷ Bookings" },
    { name: "ABD", description: "Advance Booking Days: how early guests book.", formula: "Check-in date − Booking date" },
    { name: "Direct share", description: "How much business you own, commission-free.", formula: "Direct revenue ÷ Total revenue × 100" },
    { name: "Commission cost", description: "What OTAs take from every month's revenue.", formula: "OTA revenue × Commission %" },
  ],
];

export type GuideTone = "dark" | "brown" | "peach" | "orange";

export type Guide = {
  icon: IconType;
  tone: GuideTone;
  tileLabel: string;
  type: string;
  suggested?: boolean; // placeholder asset the client hasn't confirmed yet
  title: string;
  description: string;
  cta: { label: string; href: string };
};

export const GUIDES: Guide[] = [
  {
    icon: LuChartColumn,
    tone: "dark",
    tileLabel: "Report",
    type: "Report",
    title: "India's Top Online Booking Channels — 2025",
    description: "Which OTAs and direct channels drove India's hotel bookings in 2025.",
    cta: { label: "Read the report", href: "/blog/india-top-online-booking-channels-2025" },
  },
  {
    icon: LuBookOpen,
    tone: "brown",
    tileLabel: "Hotelier's guide",
    type: "E-book",
    suggested: true,
    title: "The Direct Booking Playbook for Indian Hotels",
    description: "Website, Google, payment links and CRM: a step-by-step plan to grow direct share.",
    cta: { label: "Download free", href: "#" }, // TODO: asset URL
  },
  {
    icon: LuListChecks,
    tone: "peach",
    tileLabel: "Revenue quick tips",
    type: "Checklist",
    suggested: true,
    title: "OTA Commission Audit Checklist",
    description: "Find out what each channel really costs you, in one afternoon.",
    cta: { label: "Download free", href: "#" }, // TODO: asset URL
  },
  {
    icon: LuPlay,
    tone: "orange",
    tileLabel: "Marketing",
    type: "Webinar",
    suggested: true,
    title: "Festive Season Pricing: Win the Peaks",
    description: "On-demand session with the Bookingjini revenue team.",
    cta: { label: "Watch on demand", href: "#" }, // TODO: webinar URL
  },
];

export type Story = { value: string; accent: string; label: string; source: string; href: string };

// TODO: point each at its case-study detail page once /customer-case-studies/[slug] exists
export const STORIES: Story[] = [
  {
    value: "₹9 ",
    accent: "Cr",
    label: "revenue in Year One for a brand-new hotel",
    source: "Hotel Ramayana, Ayodhya",
    href: "/customer-case-studies",
  },
  {
    value: "−49",
    accent: "%",
    label: "OTA commission spend, without losing bookings",
    source: "Read the story",
    href: "/blog/cut-ota-commission-by-49-percent",
  },
  {
    value: "54",
    accent: "%",
    label: "of a legacy hotel's business collected through payment links",
    source: "Holiday Resorts Puri",
    href: "/customer-case-studies",
  },
  {
    value: "30",
    accent: "%",
    label: "of a resort's revenue now from direct bookings",
    source: "Tripura Resorts, Hyderabad",
    href: "/customer-case-studies",
  },
];

export type HelpLink = { icon: IconType; title: string; description: string; href: string };

export const HELP_LINKS: HelpLink[] = [
  { icon: LuCircleHelp, title: "Help centre", description: "Step-by-step answers for every Bookingjini product.", href: "#" }, // TODO
  { icon: LuPlay, title: "Video tutorials", description: "Short videos for front desk, revenue and admin teams.", href: "#" }, // TODO
  { icon: LuCode, title: "Developer docs", description: "Open API reference and integration guides.", href: "#" }, // TODO
  { icon: LuMessageSquare, title: "24/7 support", description: "Call or email us any time. Real people, every night.", href: "/contact" },
];

export const NEWSLETTER = {
  subscriberCount: "[X,XXX]", // TODO: real subscriber count from the client
  points: ["New Revenue Management Series lessons", "India booking-channel reports", "No spam. Unsubscribe any time."],
};

// How many cards the blog teaser on /resources shows per category tab; the full list lives on /blog
export const BLOG_TEASER_SIZE = 9;
