import { LuCheck } from "react-icons/lu";

import { Reveal } from "@/components/reusable/Reveal";
import { Phone } from "../blocks";
import { GUEST_PHONES } from "./data";

// Three illustrative guest screens: chat, online check-in, welcome-back offer

function ChatScreen() {
  return (
    <div className="space-y-3 text-xs">
      <div className="flex items-center gap-2.5 rounded-2xl bg-[#1E0D01] p-3 text-white">
        <span className="flex size-7 items-center justify-center rounded-full bg-primary text-xs font-semibold">S</span>
        <span>
          <span className="block text-sm font-semibold">Sea Breeze Resort</span>
          <span className="block text-[10px] text-white/60">Usually replies in minutes</span>
        </span>
      </div>
      <div className="rounded-2xl bg-[#F7F3EF] p-3 leading-relaxed">
        Hi Ananya, we can’t wait to welcome you on Friday. Check in online in 2 minutes and skip the desk.
        <span className="mt-2.5 block rounded-full bg-[#1E0D01] py-2 text-center font-semibold text-white">Check in now</span>
      </div>
      <div className="rounded-2xl bg-[#F7F3EF] p-3 leading-relaxed">
        Your sea-view room is ready. Happy anniversary! Shall we add a cake to your table tonight?
      </div>
      <div className="ml-auto w-fit rounded-2xl bg-[#FFF1E6] px-3 py-2">Yes please, that’s lovely!</div>
    </div>
  );
}

function Field({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-black/10 px-3 py-2">
      <span className="block text-[10px] text-[#1E0D01]/50">{label}</span>
      <span className="block truncate text-xs font-medium">{value}</span>
    </div>
  );
}

function CheckInScreen() {
  return (
    <div className="space-y-2.5 text-xs">
      <p className="text-center text-sm font-semibold">Online check-in</p>
      <div className="rounded-xl bg-[#F7F3EF] px-3 py-2.5">
        <span className="block font-medium">Sea Breeze Resort · 14–16 Feb</span>
        <span className="block text-[10px] text-[#1E0D01]/60">Deluxe sea view · 2 adults</span>
      </div>
      <Field label="Full name" value="Ananya Rao" />
      <Field label="Mobile" value="+91 98XXX XX214" />
      <Field label="Email" value="ananya@example.com" />
      <p className="flex items-center gap-2 text-[11px] text-[#1E0D01]/70">
        <span className="size-1.5 rounded-full bg-[#1F8A4C]" />
        ID uploaded · Aadhaar
      </p>
      <p className="flex items-center gap-2 text-[11px]">
        <span className="flex size-4 items-center justify-center rounded bg-primary text-white">
          <LuCheck aria-hidden className="h-2.5 w-2.5" strokeWidth={3.5} />
        </span>
        Send me offers for my next stay
      </p>
      <span className="block rounded-full bg-[#1E0D01] py-2.5 text-center font-semibold text-white">Complete check-in</span>
    </div>
  );
}

function OfferScreen() {
  return (
    <div className="space-y-2.5 text-xs">
      <div className="rounded-2xl bg-[#1E0D01] p-3 text-white">
        <span className="block text-[10px] font-medium tracking-[0.12em] text-primary uppercase">A year since your last visit</span>
        <span className="mt-1 block font-heading text-lg font-semibold">Welcome back, Ananya</span>
        <span className="mt-1 block text-[11px] text-white/70">Your anniversary is coming up. Your sea-view room is waiting.</span>
      </div>
      <div className="rounded-xl border border-black/10 px-3 py-2">
        <span className="block text-[10px] text-[#1E0D01]/50">Dates</span>
        <span className="block font-medium">13–15 Feb · 2 adults</span>
      </div>
      <div className="rounded-xl border border-primary/40 bg-[#FFF8F2] px-3 py-2.5">
        <div className="flex items-center justify-between gap-2">
          <span className="font-medium">Deluxe sea view</span>
          <span className="rounded-full bg-primary px-2 py-0.5 text-[9px] font-semibold text-white">Returning-guest rate</span>
        </div>
        <p className="mt-1">
          <span className="font-semibold">₹5,310 / night</span>
          <span className="text-[#1E0D01]/50"> · was </span>
          <s className="text-[#1E0D01]/50">₹6,000</s>
        </p>
      </div>
      <ul className="space-y-1.5">
        {["Anniversary cake on us", "Free late checkout", "Only when you book direct"].map((perk) => (
          <li key={perk} className="flex items-center gap-2">
            <LuCheck aria-hidden className="h-3 w-3 text-primary" strokeWidth={3} />
            {perk}
          </li>
        ))}
      </ul>
      <span className="block rounded-full bg-primary py-2.5 text-center font-semibold text-white">Book direct</span>
    </div>
  );
}

const SCREENS = [ChatScreen, CheckInScreen, OfferScreen];

export function GuestPhones() {
  return (
    <>
      <div className="mt-12 grid grid-cols-1 gap-10 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
        {SCREENS.map((Screen, i) => (
          <Reveal key={GUEST_PHONES.captions[i].title} index={i} className="sm:last:col-span-2 lg:last:col-span-1">
            <Phone {...GUEST_PHONES.captions[i]}>
              <Screen />
            </Phone>
          </Reveal>
        ))}
      </div>
      <p className="mt-8 text-center text-xs text-[#1E0D01]/50">{GUEST_PHONES.note}</p>
    </>
  );
}
