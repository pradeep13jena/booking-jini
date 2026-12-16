import type { Metadata } from "next";

import { LegalPage } from "@/components/reusable/LegalPage";
import { SECTIONS, UPDATED } from "./content";

export const metadata: Metadata = {
  title: "Cancellation Policy | Booking Jini",
  description: "How to cancel a Bookingjini subscription and what happens when you do.",
};

export default function CancellationPolicyPage() {
  return <LegalPage title="Cancellation Policy" updated={UPDATED} sections={SECTIONS} />;
}
