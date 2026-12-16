import type { Metadata } from "next";

import { LegalPage } from "@/components/reusable/LegalPage";
import { SECTIONS, UPDATED } from "./content";

export const metadata: Metadata = {
  title: "Refund Policy | Booking Jini",
  description: "Bookingjini's refund policy for its hotel software platform.",
};

export default function RefundPolicyPage() {
  return <LegalPage title="Refund Policy" updated={UPDATED} sections={SECTIONS} />;
}
