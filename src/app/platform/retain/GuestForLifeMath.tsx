"use client";

import { useState } from "react";
import Link from "next/link";
import { LuArrowRight } from "react-icons/lu";

import { cn } from "@/lib/utils";
import { DarkPanel, Eyebrow } from "../blocks";
import { GUEST_MATH } from "./data";

const rupees = (n: number) => `₹${Math.round(n).toLocaleString("en-IN")}`;
// 32,40,000 → ₹32.4 L
const lakh = (n: number) => `₹${Number((n / 100000).toFixed(1))} L`;

function StayTile({ index, ota, amount }: { index: number; ota: boolean; amount: string }) {
  return (
    <li
      className={cn(
        "rounded-xl px-2 py-2.5 text-center",
        ota ? "bg-[#1E0D01] text-white" : "border border-primary/30 bg-[#FFF1E6] text-[#1E0D01]"
      )}
    >
      <span className={cn("block text-[10px]", ota ? "text-white/60" : "text-[#1E0D01]/60")}>
        Stay {index + 1} · {ota ? "OTA" : "Direct"}
      </span>
      <span className="mt-0.5 block text-sm font-semibold">{amount}</span>
    </li>
  );
}

function Scenario({ title, otaStays, perStay }: { title: string; otaStays: number; perStay: number }) {
  return (
    <div>
      <p className="text-[11px] font-medium tracking-[0.14em] text-[#1E0D01]/50 uppercase">{title}</p>
      <ul className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
        {Array.from({ length: GUEST_MATH.stays }, (_, i) => {
          const ota = i < otaStays;
          return <StayTile key={i} index={i} ota={ota} amount={ota ? rupees(perStay) : "₹0"} />;
        })}
      </ul>
      <div className="mt-3 flex items-center justify-between gap-3 text-xs">
        <span className="text-[#1E0D01]/60">Commission paid</span>
        <span className="font-semibold">{rupees(perStay * otaStays)}</span>
      </div>
    </div>
  );
}

// Interactive "guest for life" maths: pick an OTA commission, see what Retain keeps
export function GuestForLifeMath() {
  const [rate, setRate] = useState(GUEST_MATH.defaultRate);
  const perStay = (GUEST_MATH.stayValue * rate) / 100;
  const kept = perStay * (GUEST_MATH.stays - 1);

  return (
    <DarkPanel className="grid grid-cols-1 items-center gap-8 sm:gap-10 lg:grid-cols-2">
      <div>
        <Eyebrow>{GUEST_MATH.label}</Eyebrow>
        <h2 className="mt-4 font-heading text-3xl leading-tight font-medium tracking-tight md:text-4xl lg:text-5xl">{GUEST_MATH.title}</h2>
        <p className="mt-4 max-w-md text-sm leading-relaxed text-white/70 md:text-base">
          One guest, four stays over three years, {rupees(GUEST_MATH.stayValue)} a stay, at {rate}% OTA commission. Here’s the
          difference Retain makes.
        </p>
        <div role="radiogroup" aria-label="OTA commission" className="mt-6 inline-flex flex-wrap gap-1 rounded-full bg-white/10 p-1">
          {GUEST_MATH.rates.map((r) => (
            <button
              key={r}
              type="button"
              role="radio"
              aria-checked={r === rate}
              onClick={() => setRate(r)}
              className={cn(
                "rounded-full px-4 py-3 text-xs font-medium transition-colors duration-300 sm:py-2",
                r === rate ? "bg-white text-[#1E0D01]" : "text-white/70 hover:text-white"
              )}
            >
              {r}% commission
            </button>
          ))}
        </div>
        <div className="mt-6">
          <Link
            href={GUEST_MATH.cta.href}
            className="group inline-flex min-h-10 items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-white transition-shadow duration-300 hover:shadow-[0_10px_28px_rgba(249,115,22,0.4)]"
          >
            {GUEST_MATH.cta.text}
            <LuArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>

      <div className="space-y-5 rounded-3xl bg-white p-4 text-[#1E0D01] sm:p-5 md:p-6">
        <Scenario title="Every stay through an OTA" otaStays={GUEST_MATH.stays} perStay={perStay} />
        <div className="border-t border-black/5" />
        <Scenario title="First stay via OTA, then direct with Retain" otaStays={1} perStay={perStay} />
        <div className="flex flex-col items-start justify-between gap-2 rounded-2xl bg-[#FFF1E6] p-4 sm:flex-row sm:items-center sm:gap-4" aria-live="polite">
          <span>
            <span className="block text-sm font-semibold">Kept per guest: {rupees(kept)}</span>
            <span className="block text-xs text-[#1E0D01]/60">
              Across {GUEST_MATH.returningGuests.toLocaleString("en-IN")} returning guests
            </span>
          </span>
          <span className="font-heading text-2xl font-semibold text-primary md:text-3xl">
            {lakh(kept * GUEST_MATH.returningGuests)}
          </span>
        </div>
        <p className="text-[11px] text-[#1E0D01]/50">Illustrative example</p>
      </div>
    </DarkPanel>
  );
}
