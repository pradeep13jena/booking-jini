"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import { LuSettings } from "react-icons/lu";

import { ArrowPillLink, OutlinePillLink } from "@/components/PillLinks";
import { StatRow, type Stat } from "./blocks";

const EASE = [0.65, 0, 0.35, 1] as const;

// Same left-to-right headline wipe as the Product hero
const lineVariants: Variants = {
  hidden: { clipPath: "inset(-20% 100% -20% 0%)" },
  visible: (i: number) => ({
    clipPath: "inset(-20% 0% -20% 0%)",
    transition: { duration: 0.9, delay: 0.15 + i * 0.45, ease: EASE },
  }),
};

const fadeUpVariants: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: (delay: number) => ({ opacity: 1, y: 0, transition: { duration: 0.6, delay, ease: "easeOut" } }),
};

const CONTENT_DELAY = 1.1;

const HERO_STATS: Stat[] = [
  { value: "0%", label: "Commission on direct bookings", accent: true },
  { value: "300+", label: "OTA, GDS and metasearch connections" },
  { value: "2.8 lakh", label: "Rooms kept in sync every day" },
  { value: "9,300+", label: "Hotels run on Bookingjini" },
];

export function PlatformHero() {
  const initial = useReducedMotion() ? false : "hidden";

  return (
    <section className="relative w-full overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_45%_at_50%_20%,rgba(255,196,196,0.35),transparent_70%)]"
      />

      <div className="container relative flex flex-col items-center px-5 pt-10 pb-10 text-center sm:px-6 sm:pt-14 md:pt-20">
        <motion.span
          variants={fadeUpVariants}
          initial={initial}
          animate="visible"
          custom={0}
          className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-white/60 px-4 py-2 text-sm font-medium text-[#1E0D01] backdrop-blur-sm"
        >
          <LuSettings className="h-4 w-4 text-primary" />
          One platform · Four pillars
        </motion.span>

        <h1 className="mt-5 font-heading text-4xl leading-[1.1] font-medium tracking-tight text-[#1E0D01] sm:text-5xl lg:text-6xl">
          <motion.span variants={lineVariants} initial={initial} animate="visible" custom={0} className="block">
            Sell, fill, run and retain.
          </motion.span>
          <motion.span
            variants={lineVariants}
            initial={initial}
            animate="visible"
            custom={1}
            className="block bg-linear-to-b from-[#FFB347] to-primary bg-clip-text text-transparent"
          >
            All from one login.
          </motion.span>
        </h1>

        <motion.p
          variants={fadeUpVariants}
          initial={initial}
          animate="visible"
          custom={CONTENT_DELAY}
          className="mt-6 max-w-xl text-sm leading-relaxed text-[#1E0D01]/60 md:text-base"
        >
          Bookingjini puts your booking engine, channel manager, PMS and guest CRM in one system. Win the booking, fill
          every room, run the stay and bring the guest back direct.
        </motion.p>

        <motion.div
          variants={fadeUpVariants}
          initial={initial}
          animate="visible"
          custom={CONTENT_DELAY + 0.1}
          className="mt-8 flex w-full max-w-sm flex-col items-stretch justify-center gap-3 sm:w-auto sm:max-w-none sm:flex-row sm:flex-wrap sm:items-center"
        >
          <ArrowPillLink href="/contact" text="Book a Demo" className="justify-between sm:justify-start" />
          <OutlinePillLink href="https://irof.keyio.ai/" text="Get Free Revenue Check" newTab className="text-center" />
        </motion.div>

        <motion.div
          variants={fadeUpVariants}
          initial={initial}
          animate="visible"
          custom={CONTENT_DELAY + 0.2}
          className="mt-10 w-full max-w-5xl rounded-3xl bg-white p-5 text-left shadow-[0_4px_24px_rgba(30,13,1,0.05)] sm:mt-12 sm:p-6 md:p-8"
        >
          {/* 2×2 on phones, one row from md */}
          <StatRow stats={HERO_STATS} className="grid-cols-2! gap-y-6 md:grid-cols-4! max-md:[&>div:nth-child(3)]:border-l-0 max-md:[&>div:nth-child(3)]:pl-0" />
        </motion.div>
      </div>
    </section>
  );
}
