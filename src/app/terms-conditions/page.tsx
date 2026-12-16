import type { Metadata } from "next";

import { LegalPage } from "@/components/reusable/LegalPage";
import { SECTIONS, UPDATED } from "./content";

export const metadata: Metadata = {
  title: "Terms & Conditions | Booking Jini",
  description: "The terms of use that apply to the Bookingjini website and services.",
};

export default function TermsConditionsPage() {
  return <LegalPage title="Terms & Conditions" updated={UPDATED} sections={SECTIONS} />;
}
