"use client";

import { Fragment, useEffect, useRef, type ComponentType } from "react";
import { useSearchParams } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { LuArrowDown, LuArrowRight, LuArrowUp } from "react-icons/lu";

import { cn } from "@/lib/utils";
import { pad } from "./blocks";
import { PILLAR_ANCHOR, PILLARS, parsePillar, type PillarId } from "./pillars";
import { SellDirectPillar } from "./sell-direct/SellDirectPillar";
import { DistributePillar } from "./distribute/DistributePillar";
import { ManagePillar } from "./manage/ManagePillar";
import { RetainPillar } from "./retain/RetainPillar";

const PILLAR_CONTENT: Record<PillarId, ComponentType> = {
  "sell-direct": SellDirectPillar,
  distribute: DistributePillar,
  manage: ManagePillar,
  retain: RetainPillar,
};

// 01 → 02 → 03 → 04 bar; sticks under the navbar for the whole pillar
function StepBar({ active, onSelect }: { active: PillarId; onSelect: (id: PillarId) => void }) {
  return (
    <div className="sticky top-[73px] z-40 flex lg:top-24 justify-center px-4 py-3 sm:px-6 sm:py-4">
      <nav
        aria-label="Platform pillars"
        className="flex max-w-full items-center gap-1 overflow-x-auto rounded-full border border-white bg-white/85 p-1.5 shadow-[0_8px_30px_rgba(30,13,1,0.08)] backdrop-blur-md [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {PILLARS.map((pillar, i) => {
          const selected = pillar.id === active;
          return (
            <Fragment key={pillar.id}>
              {i > 0 && <LuArrowRight aria-hidden className="h-3.5 w-3.5 shrink-0 text-[#1E0D01]/40" />}
              <a
                href={`?pillar=${pillar.id}`}
                aria-current={selected ? "page" : undefined}
                onClick={(e) => {
                  e.preventDefault();
                  onSelect(pillar.id);
                }}
                className={cn(
                  "relative flex shrink-0 items-center gap-2 rounded-full py-1.5 pr-4 pl-1.5 text-sm font-medium transition-colors duration-300",
                  selected ? "text-white" : "text-[#1E0D01] hover:text-primary"
                )}
              >
                {selected && (
                  <motion.span
                    layoutId="platform-step"
                    transition={{ type: "spring", stiffness: 400, damping: 34 }}
                    className="absolute inset-0 rounded-full bg-[#1E0D01]"
                  />
                )}
                <span
                  className={cn(
                    "relative flex size-7 items-center justify-center rounded-full text-xs transition-colors duration-300",
                    selected ? "bg-primary text-white" : "bg-[#FFF1E6] text-primary"
                  )}
                >
                  {pad(i + 1)}
                </span>
                <span className="relative">{pillar.name}</span>
              </a>
            </Fragment>
          );
        })}
      </nav>
    </div>
  );
}

// End-of-pillar card that loads the next pillar (Retain loops back to Sell direct)
function NextPillar({ current, onSelect }: { current: PillarId; onSelect: (id: PillarId) => void }) {
  const index = PILLARS.findIndex((pillar) => pillar.id === current);
  const isLast = index === PILLARS.length - 1;
  const nextIndex = isLast ? 0 : index + 1;
  const next = PILLARS[nextIndex];

  return (
    <div className="container px-5 pb-12 sm:px-6 md:pb-16 lg:pb-24">
      <button
        type="button"
        onClick={() => onSelect(next.id)}
        className="group flex w-full flex-col items-start justify-between gap-4 rounded-3xl bg-white px-5 py-5 text-left sm:flex-row sm:items-center sm:px-6 shadow-[0_4px_24px_rgba(30,13,1,0.05)] transition-colors duration-300 hover:bg-[#FCF9F6] md:px-8"
      >
        <span>
          <span className="block text-[11px] font-medium tracking-[0.14em] text-primary uppercase">
            {isLast ? "Back to the start" : "Next pillar"}
          </span>
          <span className="mt-1 block font-heading text-lg font-medium text-[#1E0D01] md:text-xl">
            {pad(nextIndex + 1)} {next.name}: {next.teaser}
          </span>
        </span>
        <span className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#1E0D01] px-4 py-2 text-xs font-semibold text-white transition-transform duration-300 group-hover:translate-y-0.5">
          {isLast ? "Start again" : "Continue"}
          {isLast ? <LuArrowUp className="h-3.5 w-3.5" /> : <LuArrowDown className="h-3.5 w-3.5" />}
        </span>
      </button>
    </div>
  );
}

export function PillarExplorer() {
  const searchParams = useSearchParams();
  const active = parsePillar(searchParams.get("pillar"));
  const reduceMotion = useReducedMotion();
  const anchorRef = useRef<HTMLDivElement>(null);
  // Only scroll after a user switch, never on first load or Back/Forward
  const scrollPending = useRef(false);

  useEffect(() => {
    if (!scrollPending.current) return;
    scrollPending.current = false;
    anchorRef.current?.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
  }, [active, reduceMotion]);

  const select = (id: PillarId) => {
    scrollPending.current = true;
    if (id === active) {
      anchorRef.current?.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
      scrollPending.current = false;
      return;
    }
    // Native pushState is synced with Next's router: useSearchParams updates, no server round trip
    window.history.pushState(null, "", `?pillar=${id}`);
  };

  const Content = PILLAR_CONTENT[active];

  return (
    <section className="relative w-full">
      <StepBar active={active} onSelect={select} />
      {/* Lands just under the sticky navbar + step bar */}
      <div ref={anchorRef} id={PILLAR_ANCHOR} className="scroll-mt-44" />
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={active}
          initial={reduceMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduceMotion ? undefined : { opacity: 0, transition: { duration: 0.15 } }}
          transition={{ duration: 0.4, ease: "easeOut" }}
        >
          <Content />
          <NextPillar current={active} onSelect={select} />
        </motion.div>
      </AnimatePresence>
    </section>
  );
}
