"use client";

import { motion, useReducedMotion } from "framer-motion";

import { Reveal } from "@/components/reusable/Reveal";
import { cn } from "@/lib/utils";
import { Card, Chip, Eyebrow, PreviewFrame, StatRow } from "../blocks";
import { DEAL, LOOKERS, PREVIEW_STATS, RESULTS, WHY_DIRECT } from "./data";

// Intro visual: direct vs OTA price, one-tap UPI checkout
export function PricePreview() {
  return (
    <PreviewFrame>
      <div className="rounded-2xl bg-[#F7F3EF] p-3 md:p-4">
        <div className="grid grid-cols-2 gap-3">
          <div className="rounded-xl bg-[#1E0D01] p-3 text-white md:p-4">
            <p className="text-[11px] text-white/60">Your website</p>
            <p className="mt-1 font-heading text-2xl font-semibold md:text-3xl">₹5,400</p>
            <p className="mt-1 text-[11px] text-primary">Breakfast included</p>
          </div>
          <div className="rounded-xl bg-white p-3 md:p-4">
            <p className="text-[11px] text-[#1E0D01]/60">On an OTA</p>
            <p className="mt-1 font-heading text-2xl font-semibold text-[#1E0D01]/60 md:text-3xl">₹6,200</p>
            <p className="mt-1 text-[11px] text-red-400">+18% commission</p>
          </div>
        </div>
        <div className="mt-3 flex items-center justify-between gap-3 rounded-full bg-primary px-4 py-3 text-white">
          <span className="text-xs font-semibold sm:text-sm">Pay ₹11,700 with UPI</span>
          <span className="shrink-0 text-[11px] text-white/80">Booked in 28s</span>
        </div>
      </div>
      <StatRow stats={PREVIEW_STATS} className="mt-5" />
    </PreviewFrame>
  );
}

// Bar track length is scaled so the top deterrent fills ~90% of it
const BAR_SCALE = 33;

function DeterrentBar({ value, index }: { value: number; index: number }) {
  const reduceMotion = useReducedMotion();
  const width = `${(value / BAR_SCALE) * 100}%`;
  return (
    <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-black/5">
      <motion.div
        className="h-full rounded-full bg-primary"
        initial={reduceMotion ? false : { width: 0 }}
        whileInView={{ width }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 0.9, delay: index * 0.1, ease: "easeOut" }}
        style={reduceMotion ? { width } : undefined}
      />
    </div>
  );
}

// Look-vs-book stats, the gap card and the deterrent bars
export function LookersGrid() {
  const { stats, gap, source, deterrents } = LOOKERS;
  return (
    <div className="mt-12 grid grid-cols-1 gap-4 lg:grid-cols-[2fr_3fr]">
      <div className="flex flex-col gap-4">
        <div className="grid grid-cols-2 gap-4">
          {stats.map((stat, i) => (
            <Card key={stat.label} index={i} className="p-4 sm:p-5">
              <p className="font-heading text-3xl font-medium tracking-tight sm:text-4xl md:text-5xl">{stat.value}</p>
              <p className="mt-2 text-xs text-[#1E0D01]/60 md:text-sm">{stat.label}</p>
            </Card>
          ))}
        </div>
        <Card dark index={2} className="p-5">
          <Eyebrow>{gap.label}</Eyebrow>
          <h3 className="mt-3 font-heading text-xl font-semibold md:text-2xl">{gap.title}</h3>
          <p className="mt-2 text-sm leading-relaxed text-white/70">{gap.description}</p>
        </Card>
        <p className="text-[11px] leading-relaxed text-[#1E0D01]/50">{source}</p>
      </div>

      <Card index={1} className="p-5 md:p-6">
        <Eyebrow>{deterrents.label}</Eyebrow>
        <h3 className="mt-2 max-w-md font-heading text-lg font-semibold md:text-xl">{deterrents.title}</h3>
        <ul className="mt-6 space-y-5">
          {deterrents.items.map((item, i) => (
            <li key={item.reason}>
              <div className="flex items-baseline justify-between gap-4 text-sm">
                <span className="font-medium text-[#1E0D01]">{item.reason}</span>
                <span className="font-heading font-semibold text-primary">{item.value}%</span>
              </div>
              <DeterrentBar value={item.value} index={i} />
              <p className="mt-1.5 text-xs text-[#1E0D01]/60">→ {item.fix}</p>
            </li>
          ))}
        </ul>
      </Card>
    </div>
  );
}

// Deal of the day pop-up mock
export function DealCard() {
  const { card } = DEAL;
  return (
    <div className="rounded-3xl bg-[#1E0D01] p-5 text-white md:p-6">
      <Eyebrow>{card.label}</Eyebrow>
      <p className="mt-2 font-heading text-2xl font-semibold">{card.room}</p>
      <div className="mt-4 grid grid-cols-2 gap-3">
        <div className="rounded-xl bg-primary/25 p-3">
          <p className="text-[11px] text-white/70">{card.direct.label}</p>
          <p className="mt-1 font-heading text-xl font-semibold">{card.direct.price}</p>
        </div>
        <div className="rounded-xl bg-white/10 p-3">
          <p className="text-[11px] text-white/60">{card.other.label}</p>
          <p className="mt-1 font-heading text-xl font-semibold">{card.other.price}</p>
        </div>
      </div>
      <div className="mt-3 flex flex-wrap gap-2">
        {card.perks.map((perk) => (
          <Chip key={perk} dark>
            {perk}
          </Chip>
        ))}
      </div>
      <span className="mt-4 flex w-full items-center justify-center rounded-full bg-primary py-3 text-sm font-semibold">
        {card.cta}
      </span>
    </div>
  );
}

// ₹50L worked example: copy left, 2×2 figures right
export function CommissionExample() {
  const { example } = WHY_DIRECT;
  return (
    <Reveal className="mt-10 grid grid-cols-1 items-center gap-6 rounded-3xl bg-[#1E0D01] p-5 text-white sm:mt-12 sm:gap-8 sm:rounded-4xl sm:p-6 md:p-8 lg:grid-cols-2">
      <div>
        <Eyebrow>{example.label}</Eyebrow>
        <p className="mt-3 font-heading text-2xl font-semibold md:text-3xl">{example.title}</p>
        <p className="mt-3 text-xs text-white/60 md:text-sm">{example.note}</p>
      </div>
      <dl className="grid grid-cols-2 gap-3">
        {example.figures.map((figure) => (
          <div key={figure.label} className={cn("rounded-xl p-3 sm:p-4", figure.accent ? "bg-primary" : "bg-white/10")}>
            <dt className={cn("text-[11px]", figure.accent ? "text-white/90" : "text-white/60")}>{figure.label}</dt>
            <dd className="mt-1 font-heading text-xl font-semibold md:text-2xl">{figure.value}</dd>
          </div>
        ))}
      </dl>
    </Reveal>
  );
}

export function ResultCards() {
  return (
    <ul className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-3">
      {RESULTS.items.map((item, i) => (
        <li key={item.value} className="flex">
          <Card index={i} className="w-full">
            <p className="font-heading text-3xl font-medium tracking-tight text-primary sm:text-4xl md:text-5xl">{item.value}</p>
            <p className="mt-3 text-sm leading-relaxed text-[#1E0D01]">{item.label}</p>
            <p className="mt-3 text-xs text-[#1E0D01]/50">{item.caption}</p>
          </Card>
        </li>
      ))}
    </ul>
  );
}
