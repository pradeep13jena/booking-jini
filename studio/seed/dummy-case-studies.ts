// DUMMY CUSTOMER STORIES for development and client demos.
// Stories 1–3 use the card copy from the design; their "full story" bodies are
// placeholder text. Stories 4–8 are fictional hotels that only exist so
// pagination has more than one page. Every ID starts with "dummy-", so
// `npm run seed:remove` deletes them all before launch.

import type { BodyNode } from "./dummy-content";

export type DummyStat = { value: string; accent?: string; label: string };

export type DummyCaseStudy = {
  id: string;
  hotelName: string;
  title: string;
  slug: string;
  hotelType: string;
  location: string;
  propertySize: string;
  stats: [DummyStat, DummyStat, DummyStat];
  summaryHeading: string;
  summary: string;
  products: string[];
  ctaText: string;
  publishedAt: string;
  body: BodyNode[];
};

export const DUMMY_CASE_STUDIES: DummyCaseStudy[] = [
  {
    id: "dummy-case-study-hotel-ramayana",
    hotelName: "Hotel Ramayana",
    title: "Hotel Ramayana grows from its first booking to ₹9 crore in Year One with Bookingjini",
    slug: "hotel-ramayana",
    hotelType: "4-star hotel",
    location: "Ayodhya, Uttar Pradesh",
    propertySize: "80+ keys",
    stats: [
      { value: "₹9 ", accent: "Cr", label: "revenue in the first financial year" },
      { value: "10,771", label: "room nights sold in Year One" },
      { value: "80", accent: "+", label: "keys live across OTAs and direct channels from launch" },
    ],
    summaryHeading: "Starting from zero",
    summary:
      "When Ayodhya emerged as one of India's fastest-growing travel destinations, Hotel Ramayana opened its doors as a brand-new 80+ key, 4-star hotel. The rooms were ready and demand was rising, but as first-time hotel owners, the team didn't know where to begin online, from choosing the right OTAs to setting rates to bringing in direct bookings.",
    products: ["Booking Engine", "Channel Manager", "PMS Integration"],
    ctaText: "Opening a new hotel? Let's build your success story together.",
    publishedAt: "2026-11-20T09:00:00Z",
    body: [
      { p: "When Ayodhya emerged as one of India's fastest-growing travel destinations, Hotel Ramayana opened its doors as a brand-new 80+ key, 4-star hotel. Demand was rising, but the owners had never run a hotel online." },
      { h2: "The challenge" },
      { list: ["No booking history to base rates on.", "No presence on OTAs on opening day.", "No way for guests to book on the hotel's own website."] },
      { h2: "What we set up" },
      { p: "Bookingjini connected all 80+ keys to the major OTAs through the Channel Manager before launch, put a Booking Engine on the hotel's website and linked both to the PMS, so every booking updated inventory everywhere at once." },
      { quote: "We opened with every room live everywhere, on day one." },
      { h2: "The result" },
      { p: "In its first financial year the hotel sold 10,771 room nights and crossed ₹9 crore in revenue." },
    ],
  },
  {
    id: "dummy-case-study-himalayan-splendour",
    hotelName: "Himalayan Splendour",
    title: "Himalayan Splendour opens a new revenue channel with its first-ever website bookings",
    slug: "himalayan-splendour",
    hotelType: "3-star hotel",
    location: "Dhanaulti, Uttarakhand",
    propertySize: "23 rooms",
    stats: [
      { value: "23", accent: " rooms", label: "3-star hotel in the hills" },
      { value: "1", accent: " month", label: "from booking engine launch to first direct booking" },
      { value: "2–3", accent: "%", label: "of total business now from the hotel's own website" },
    ],
    summaryHeading: "A strong team, one untapped channel",
    summary:
      "Himalayan Splendour is a 23-room, 3-star hotel in Dhanaulti, run by a professional, hands-on team. Their guests came through OTAs and offline channels, but the idea of earning revenue directly from their own website was completely new to them. Direct booking simply wasn't part of how the hotel did business.",
    products: ["Channel Manager", "Booking Engine"],
    ctaText: "Ready to start earning from your own website?",
    publishedAt: "2026-11-10T09:00:00Z",
    body: [
      { p: "Himalayan Splendour had a capable team and steady OTA business, but its website was a brochure: guests could look, not book." },
      { h2: "What changed" },
      { p: "We added a Booking Engine to the website, synced to the same inventory as the OTAs through the Channel Manager, so there was no risk of overbooking." },
      { h2: "The result" },
      { p: "The first direct booking arrived within a month. Today 2–3% of the hotel's business comes from its own website, commission-free." },
    ],
  },
  {
    id: "dummy-case-study-holiday-resorts-puri",
    hotelName: "Holiday Resorts Puri",
    title: "Holiday Resorts Puri turns loyal guests into lasting profit with Bookingjini",
    slug: "holiday-resorts-puri",
    hotelType: "4-star legacy hotel",
    location: "Puri, Odisha",
    propertySize: "92 rooms",
    stats: [
      { value: "54", accent: "%", label: "of total business through Bookingjini payment links" },
      { value: "20–22", accent: "%", label: "of total business from the hotel's own website" },
      { value: "₹8,244", label: "average room rate" },
    ],
    summaryHeading: "A legacy brand, a new generation",
    summary:
      "Holiday Resorts Puri is one of the most recognised names in Puri, a 92-room, 4-star legacy hotel that generations of travellers have returned to. When the new generation of the family took over, they wanted to bring the hotel's operations into a modern, integrated system. But their goal was never just new software. Their goal was profitability.",
    products: ["Booking Engine", "Payment Links", "CRM", "Channel Manager"],
    ctaText: "Ready to make your loyal guests your biggest revenue channel?",
    publishedAt: "2026-11-01T09:00:00Z",
    body: [
      { p: "Generations of families have returned to Holiday Resorts Puri. Most of them booked by phone, and many were paying the hotel through an OTA anyway." },
      { h2: "Loyal guests, paid for twice" },
      { p: "The new management saw commission going out on guests who already knew the hotel. They wanted those guests to book direct." },
      { h2: "What we set up" },
      { list: ["Payment Links so phone and WhatsApp enquiries could pay on the spot.", "A Booking Engine on the website for guests who book online.", "CRM to bring past guests back with direct offers."] },
      { h2: "The result" },
      { p: "Payment Links now carry 54% of the hotel's business and the website another 20–22%, at an average room rate of ₹8,244." },
    ],
  },
  {
    id: "dummy-case-study-coral-bay-retreat",
    hotelName: "Coral Bay Retreat",
    title: "Coral Bay Retreat fills its monsoon season with direct bookings",
    slug: "coral-bay-retreat",
    hotelType: "3-star resort",
    location: "Gokarna, Karnataka",
    propertySize: "34 rooms",
    stats: [
      { value: "38", accent: "%", label: "higher monsoon occupancy year on year" },
      { value: "31", accent: "%", label: "of bookings now direct" },
      { value: "₹4.2 ", accent: "L", label: "commission saved in one season" },
    ],
    summaryHeading: "The quiet months",
    summary:
      "Coral Bay Retreat ran full from October to March and close to empty in the monsoon. The team wanted a way to reach guests who love the rains without handing a quarter of every booking to OTAs.",
    products: ["Booking Engine", "CRM", "Revenue Management"],
    ctaText: "Want to fill your slow season?",
    publishedAt: "2026-10-18T09:00:00Z",
    body: [
      { p: "Sample story for demos. Coral Bay Retreat is a fictional resort." },
      { h2: "What changed" },
      { p: "Monsoon packages on the website, priced by demand and sent to past guests through the CRM." },
    ],
  },
  {
    id: "dummy-case-study-saffron-courtyard",
    hotelName: "The Saffron Courtyard",
    title: "The Saffron Courtyard cuts OTA commission by 41% in six months",
    slug: "the-saffron-courtyard",
    hotelType: "Heritage hotel",
    location: "Jaipur, Rajasthan",
    propertySize: "41 rooms",
    stats: [
      { value: "41", accent: "%", label: "less OTA commission in six months" },
      { value: "2", accent: "x", label: "website bookings" },
      { value: "6", accent: " months", label: "from setup to result" },
    ],
    summaryHeading: "Heritage charm, modern costs",
    summary:
      "The Saffron Courtyard is a family-run haveli with loyal foreign guests. Almost all of them booked through OTAs, and commission had become the hotel's second-largest cost after staff.",
    products: ["Booking Engine", "Channel Manager", "Metasearch"],
    ctaText: "Paying too much in commission?",
    publishedAt: "2026-10-05T09:00:00Z",
    body: [
      { p: "Sample story for demos. The Saffron Courtyard is a fictional hotel." },
      { h2: "What changed" },
      { p: "Metasearch listings sent price-comparing guests straight to the hotel's own booking engine." },
    ],
  },
  {
    id: "dummy-case-study-pinecrest-cottages",
    hotelName: "Pinecrest Cottages",
    title: "Pinecrest Cottages goes live on 12 OTAs in a single afternoon",
    slug: "pinecrest-cottages",
    hotelType: "Boutique stay",
    location: "Munnar, Kerala",
    propertySize: "18 cottages",
    stats: [
      { value: "12", label: "OTAs connected in one afternoon" },
      { value: "0", label: "overbookings since launch" },
      { value: "3", accent: " hrs", label: "a week saved on rate updates" },
    ],
    summaryHeading: "Too many extranets",
    summary:
      "The owner of Pinecrest Cottages was updating rates by hand on four OTA extranets every evening, and still got the occasional double booking. Adding more channels felt impossible.",
    products: ["Channel Manager", "PMS Integration"],
    ctaText: "Tired of updating every OTA by hand?",
    publishedAt: "2026-09-22T09:00:00Z",
    body: [
      { p: "Sample story for demos. Pinecrest Cottages is a fictional property." },
      { h2: "What changed" },
      { p: "One Channel Manager now pushes rates and availability to all 12 OTAs at once." },
    ],
  },
  {
    id: "dummy-case-study-hotel-northgate",
    hotelName: "Hotel Northgate",
    title: "Hotel Northgate wins back corporate guests with a direct booking engine",
    slug: "hotel-northgate",
    hotelType: "Business hotel",
    location: "Guwahati, Assam",
    propertySize: "60 rooms",
    stats: [
      { value: "27", accent: "%", label: "of corporate stays booked direct" },
      { value: "₹6,180", label: "average room rate" },
      { value: "15", label: "corporate accounts on negotiated rates" },
    ],
    summaryHeading: "Corporate guests, booked elsewhere",
    summary:
      "Hotel Northgate's weekday business came from companies whose travel desks booked through OTAs. The hotel had negotiated rates with them but no easy way for their staff to use those rates online.",
    products: ["Booking Engine", "Payment Links"],
    ctaText: "Want corporate guests to book direct?",
    publishedAt: "2026-09-08T09:00:00Z",
    body: [
      { p: "Sample story for demos. Hotel Northgate is a fictional hotel." },
      { h2: "What changed" },
      { p: "Promo codes for each corporate account on the booking engine, and payment links for travel desks." },
    ],
  },
  {
    id: "dummy-case-study-riverstone-resort",
    hotelName: "Riverstone Resort",
    title: "Riverstone Resort doubles its average daily rate on festival weekends",
    slug: "riverstone-resort",
    hotelType: "4-star resort",
    location: "Rishikesh, Uttarakhand",
    propertySize: "48 rooms",
    stats: [
      { value: "2", accent: "x", label: "average daily rate on festival weekends" },
      { value: "94", accent: "%", label: "occupancy during the yoga festival" },
      { value: "₹11 ", accent: "L", label: "extra revenue in one season" },
    ],
    summaryHeading: "One price for every night",
    summary:
      "Riverstone Resort charged the same rate in festival week as on a quiet Tuesday. It sold out months ahead of every big event, a sure sign the rooms were priced too low.",
    products: ["Revenue Management", "Channel Manager", "Booking Engine"],
    ctaText: "Selling out too early?",
    publishedAt: "2026-08-25T09:00:00Z",
    body: [
      { p: "Sample story for demos. Riverstone Resort is a fictional resort." },
      { h2: "What changed" },
      { p: "Rates now rise automatically with demand, inside a floor and ceiling the owners set." },
    ],
  },
];
