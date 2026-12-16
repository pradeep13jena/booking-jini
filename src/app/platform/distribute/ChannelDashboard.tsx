"use client";

import { useState, type ComponentType } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { LuCheck } from "react-icons/lu";

import { cn } from "@/lib/utils";
import { DarkPanel } from "../blocks";
import {
  CHANNEL_REVENUE,
  CONNECT_STEPS,
  DASHBOARD_STATS,
  DASHBOARD_TABS,
  DEMAND_DAYS,
  REVENUE_SUGGESTION,
  RULES,
  type DashboardTabId,
} from "./data";

const BAR_TONE = { dark: "bg-[#1E0D01]", primary: "bg-primary", muted: "bg-[#1E0D01]/35" };
const DEMAND_TONE = { High: "bg-primary text-white", Medium: "bg-[#FFF1E6] text-primary", Low: "bg-[#F7F3EF] text-[#1E0D01]/60" };

// Revenue by channel; bars grow in relative to the biggest channel
function RevenuePanel() {
  const reduceMotion = useReducedMotion();
  const max = Math.max(...CHANNEL_REVENUE.map((c) => c.share));

  return (
    <>
      <ul className="space-y-3">
        {CHANNEL_REVENUE.map((channel, i) => (
          <li key={channel.name} className="grid grid-cols-[5.5rem_1fr_auto] items-center gap-3 text-xs sm:grid-cols-[7rem_1fr_2.5rem_3.5rem]">
            <span className="truncate text-[#1E0D01]">{channel.name}</span>
            <span className="h-2 overflow-hidden rounded-full bg-[#F7F3EF]">
              <motion.span
                className={cn("block h-full rounded-full", BAR_TONE[channel.tone])}
                initial={reduceMotion ? false : { width: 0 }}
                animate={{ width: `${(channel.share / max) * 100}%` }}
                transition={{ duration: 0.8, delay: i * 0.08, ease: "easeOut" }}
              />
            </span>
            <span className="hidden text-right text-[#1E0D01]/60 sm:block">{channel.share}%</span>
            <span className="text-right font-medium text-[#1E0D01]">{channel.amount}</span>
          </li>
        ))}
      </ul>

      <div className="mt-5 flex flex-col gap-3 rounded-2xl bg-[#FFF1E6] p-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-xs font-semibold text-[#1E0D01]">{REVENUE_SUGGESTION.title}</p>
          <p className="mt-1 text-xs text-[#1E0D01]/70">{REVENUE_SUGGESTION.text}</p>
        </div>
        <span className="self-start rounded-full bg-primary px-3 py-1.5 text-xs font-semibold whitespace-nowrap text-white sm:self-auto">
          {REVENUE_SUGGESTION.action}
        </span>
      </div>
    </>
  );
}

function ConnectPanel() {
  return (
    <>
      <ul className="space-y-2">
        {CONNECT_STEPS.map((step) => (
          <li key={step.label} className="flex items-center justify-between gap-3 rounded-xl bg-[#F7F3EF] px-3 py-3 text-xs sm:px-4">
            <span className="flex items-center gap-3 text-[#1E0D01]">
              <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-primary text-white">
                <LuCheck aria-hidden className="h-3 w-3" strokeWidth={3} />
              </span>
              {step.label}
            </span>
            <span className="shrink-0 text-[#1E0D01]/60">{step.detail}</span>
          </li>
        ))}
      </ul>
      <div className="mt-5 flex items-center justify-between gap-3 rounded-2xl bg-[#FFF1E6] p-4">
        <p className="text-xs font-semibold text-[#1E0D01]">Trip.com is ready to go live</p>
        <span className="rounded-full bg-primary px-3 py-1.5 text-xs font-semibold text-white">Go live</span>
      </div>
    </>
  );
}

function RulesPanel() {
  return (
    <ul className="divide-y divide-black/5">
      {RULES.map((rule) => (
        <li key={rule.rule} className="flex items-center justify-between gap-3 py-3 text-xs">
          <span>
            <span className="block font-medium text-[#1E0D01]">{rule.rule}</span>
            <span className="mt-0.5 block text-[#1E0D01]/60">{rule.scope}</span>
          </span>
          <span
            className={cn(
              "shrink-0 rounded-full px-2.5 py-1 font-medium",
              rule.status === "Active" ? "bg-emerald-50 text-emerald-700" : "bg-[#FFF1E6] text-primary"
            )}
          >
            {rule.status}
          </span>
        </li>
      ))}
    </ul>
  );
}

function PricingPanel() {
  return (
    <ul className="space-y-2">
      {DEMAND_DAYS.map((day) => (
        <li key={day.day} className="grid grid-cols-[1fr_auto_auto] items-center gap-2 rounded-xl bg-[#F7F3EF] px-3 py-3 text-xs sm:gap-3 sm:px-4">
          <span className="font-medium text-[#1E0D01]">{day.day}</span>
          <span className={cn("rounded-full px-2.5 py-1 font-medium", DEMAND_TONE[day.demand])}>{day.demand}</span>
          <span className="text-right text-[#1E0D01]">
            <span className="text-[#1E0D01]/50 line-through">{day.current}</span> {day.suggested}
          </span>
        </li>
      ))}
    </ul>
  );
}

const PANELS: Record<DashboardTabId, { title: string; Body: ComponentType }> = {
  revenue: { title: "Revenue by channel · last 30 days", Body: RevenuePanel },
  connect: { title: "New channel · Trip.com", Body: ConnectPanel },
  rules: { title: "Rules running now", Body: RulesPanel },
  pricing: { title: "Suggested rates · Deluxe Sea View", Body: PricingPanel },
};

// Dark dashboard: the tab list on the left swaps the sample screen on the right
export function ChannelDashboard() {
  const [active, setActive] = useState<DashboardTabId>("revenue");
  const reduceMotion = useReducedMotion();
  const panel = PANELS[active];

  return (
    <DarkPanel className="mt-10 grid grid-cols-1 gap-4 p-3 sm:mt-12 sm:gap-6 sm:p-4 md:p-6 lg:grid-cols-[2fr_3fr] lg:gap-8">
      <div role="tablist" aria-label="Channel Manager views" className="flex flex-col gap-1">
        {DASHBOARD_TABS.map((tab) => {
          const selected = tab.id === active;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              id={`dist-tab-${tab.id}`}
              aria-selected={selected}
              aria-controls="dist-panel"
              onClick={() => setActive(tab.id)}
              className={cn(
                "rounded-2xl px-3 py-3 text-left transition-colors duration-300 sm:px-4 sm:py-3.5",
                selected ? "bg-white/10" : "hover:bg-white/5"
              )}
            >
              <span className="block text-sm font-semibold text-white">{tab.title}</span>
              <span className={cn("mt-1 block text-xs leading-relaxed", selected ? "text-white/70" : "text-white/50")}>
                {tab.description}
              </span>
            </button>
          );
        })}
      </div>

      <div
        id="dist-panel"
        role="tabpanel"
        aria-labelledby={`dist-tab-${active}`}
        className="rounded-3xl bg-white p-3 text-[#1E0D01] sm:p-4 md:p-5"
      >
        <div className="mb-4 flex items-center justify-between gap-3">
          <p className="text-sm font-semibold">{panel.title}</p>
          <span className="shrink-0 rounded-full bg-[#F7F3EF] px-2.5 py-1 text-[11px] text-[#1E0D01]/60">Sample data</span>
        </div>

        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={active}
            initial={reduceMotion ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? undefined : { opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <panel.Body />
            <dl className="mt-4 grid grid-cols-3 gap-2">
              {DASHBOARD_STATS[active].map((stat) => (
                <div key={stat.label} className="min-w-0 rounded-xl bg-[#F7F3EF] p-2.5 sm:p-3">
                  <dd className="font-heading text-sm font-semibold break-words sm:text-lg">{stat.value}</dd>
                  <dt className="mt-0.5 text-[11px] leading-snug text-[#1E0D01]/60">{stat.label}</dt>
                </div>
              ))}
            </dl>
          </motion.div>
        </AnimatePresence>
      </div>
    </DarkPanel>
  );
}
