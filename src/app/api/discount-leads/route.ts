import { NextResponse } from "next/server";

// Proxies the "Claim 30% discount" popup to the Bookingjini datamart webhook.
// Unlike /api/leads there's no reCAPTCHA here; the honeypot field is the only bot filter.
const WEBHOOK_URL = process.env.LEADS_WEBHOOK_URL ?? "https://datamart.bookingjini.com/api/leads/webhook";
const FORM_NAME = "30% Discount Popup"; // datamart filters on this
const UPSTREAM_TIMEOUT_MS = 10_000;

type DiscountLeadRequest = {
  fullName?: unknown;
  hotelName?: unknown;
  rooms?: unknown;
  city?: unknown;
  phone?: unknown;
  eligible?: unknown;
  pageUrl?: unknown;
  website?: unknown; // honeypot: hidden from people, bots fill it in
};

const clean = (value: unknown, max: number) => (typeof value === "string" ? value.trim().slice(0, max) : "");

const PHONE_RE = /^\+?[\d\s()-]{7,20}$/;
const ROOMS_RE = /^\d{1,5}$/;

export async function POST(request: Request) {
  let body: DiscountLeadRequest;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  // Bot filled the hidden field: pretend it worked so it doesn't retry, but send nothing
  if (clean(body.website, 200)) return NextResponse.json({ ok: true });

  const lead = {
    full_name: clean(body.fullName, 120),
    hotel_name: clean(body.hotelName, 200),
    number_of_rooms: clean(body.rooms, 5),
    city: clean(body.city, 120),
    phone_number: clean(body.phone, 20),
  };

  if (Object.values(lead).some((value) => !value)) {
    return NextResponse.json({ error: "Please fill in every field." }, { status: 400 });
  }
  if (!ROOMS_RE.test(lead.number_of_rooms) || Number(lead.number_of_rooms) < 1) {
    return NextResponse.json({ error: "Please enter a valid number of rooms." }, { status: 400 });
  }
  if (!PHONE_RE.test(lead.phone_number)) {
    return NextResponse.json({ error: "Please enter a valid phone number." }, { status: 400 });
  }

  // Only accept page URLs from this site; fall back to the request origin
  const origin = new URL(request.url).origin;
  const pageUrl = clean(body.pageUrl, 500);
  const page_url = pageUrl.startsWith(origin) ? pageUrl : `${origin}/`;

  try {
    const upstream = await fetch(WEBHOOK_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        source: "Website",
        ...lead,
        eligible: body.eligible === true ? "Yes" : "No",
        source_meta: { form_name: FORM_NAME, page_url },
      }),
      signal: AbortSignal.timeout(UPSTREAM_TIMEOUT_MS),
      cache: "no-store",
    });

    if (!upstream.ok) {
      console.error("Discount lead webhook rejected the lead", upstream.status, await upstream.text().catch(() => ""));
      return NextResponse.json({ error: "We couldn't send your details. Please try again." }, { status: 502 });
    }

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Discount lead webhook unreachable", error);
    return NextResponse.json({ error: "We couldn't send your details. Please try again." }, { status: 502 });
  }
}
