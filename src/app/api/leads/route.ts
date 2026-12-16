import { NextResponse } from "next/server";

// Proxies website lead forms to the Bookingjini datamart webhook.
// The reCAPTCHA token is passed through untouched: datamart verifies it with Google.
// Never verify it here as well — tokens are single-use, so datamart's check would then fail.
const WEBHOOK_URL = process.env.LEADS_WEBHOOK_URL ?? "https://datamart.bookingjini.com/api/leads/webhook";
const FORM_NAME = "Demo Request Form"; // datamart filters on this; keep in sync with the old site
const UPSTREAM_TIMEOUT_MS = 10_000;

type LeadRequest = {
  fullName?: unknown;
  email?: unknown;
  phone?: unknown;
  propertyName?: unknown;
  propertyLocation?: unknown;
  recaptcha?: unknown;
  pageUrl?: unknown;
  website?: unknown; // honeypot: hidden from people, bots fill it in
};

const clean = (value: unknown, max: number) => (typeof value === "string" ? value.trim().slice(0, max) : "");

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_RE = /^\+?[\d\s()-]{7,20}$/;

export async function POST(request: Request) {
  let body: LeadRequest;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  // Bot filled the hidden field: pretend it worked so it doesn't retry, but send nothing
  if (clean(body.website, 200)) return NextResponse.json({ ok: true });

  const lead = {
    full_name: clean(body.fullName, 120),
    email: clean(body.email, 200),
    phone_number: clean(body.phone, 20),
    property_name: clean(body.propertyName, 200),
    city: clean(body.propertyLocation, 120),
  };
  const recaptcha = clean(body.recaptcha, 4000);

  if (Object.values(lead).some((value) => !value)) {
    return NextResponse.json({ error: "Please fill in every field." }, { status: 400 });
  }
  if (!EMAIL_RE.test(lead.email)) {
    return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
  }
  if (!PHONE_RE.test(lead.phone_number)) {
    return NextResponse.json({ error: "Please enter a valid phone number." }, { status: 400 });
  }
  if (!recaptcha) {
    return NextResponse.json({ error: "Please confirm you're not a robot." }, { status: 400 });
  }

  // Only accept page URLs from this site; fall back to the request origin
  const origin = new URL(request.url).origin;
  const pageUrl = clean(body.pageUrl, 500);
  const page_url = pageUrl.startsWith(origin) ? pageUrl : `${origin}/contact`;

  try {
    const upstream = await fetch(WEBHOOK_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        source: "Website",
        ...lead,
        recaptcha,
        source_meta: { form_name: FORM_NAME, page_url },
      }),
      signal: AbortSignal.timeout(UPSTREAM_TIMEOUT_MS),
      cache: "no-store",
    });

    if (!upstream.ok) {
      // Log status + body for debugging; the body may say e.g. the captcha was rejected
      console.error("Lead webhook rejected the lead", upstream.status, await upstream.text().catch(() => ""));
      return NextResponse.json({ error: "We couldn't send your message. Please try again." }, { status: 502 });
    }

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Lead webhook unreachable", error);
    return NextResponse.json({ error: "We couldn't send your message. Please try again." }, { status: 502 });
  }
}
