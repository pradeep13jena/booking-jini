import type { Metadata } from "next";

import { LegalPage } from "@/components/reusable/LegalPage";
import { SECTIONS, UPDATED } from "./content";

export const metadata: Metadata = {
  title: "Privacy Policy | Booking Jini",
  description: "How Bookingjini collects, uses and protects personal information shared on our website.",
};

export default function PrivacyPolicyPage() {
  return <LegalPage title="Privacy Policy" updated={UPDATED} sections={SECTIONS} />;
}
