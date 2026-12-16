import type { ContactForm } from "./data";

export type LeadSubmission = ContactForm & { recaptcha: string; website: string };

// Posts the lead to our own route (src/app/api/leads/route.ts), which forwards it to datamart.
// Throws with a user-facing message when it fails.
export async function sendLead(submission: LeadSubmission): Promise<void> {
  let response: Response;
  try {
    response = await fetch("/api/leads", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...submission, pageUrl: window.location.href }),
    });
  } catch {
    throw new Error("Network error. Check your connection and try again.");
  }

  if (!response.ok) {
    const data = (await response.json().catch(() => null)) as { error?: string } | null;
    throw new Error(data?.error ?? "Something went wrong. Please try again.");
  }
}
