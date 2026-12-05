"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import { LuSearch } from "react-icons/lu";

import { HERO_LINKS } from "./data";

const EASE = [0.65, 0, 0.35, 1] as const;

// Same left-to-right wipe as the other heroes; negative inset keeps descenders visible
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

export function ResourcesHero() {
  const initial = useReducedMotion() ? false : "hidden";
  const router = useRouter();
  const [query, setQuery] = useState("");

  // Search runs in the blog section (?q=…); it filters there and scrolls into view
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const q = query.trim();
    router.push(q ? `/resources?q=${encodeURIComponent(q)}#blog` : "/resources#blog", { scroll: false });
    document.getElementById("blog")?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <section className="relative w-full overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_70%_at_50%_50%,rgba(255,196,196,0.35),transparent_70%)]"
      />

      <div className="container relative flex flex-col items-center px-6 pt-20 pb-20 text-center md:pt-28 md:pb-24">
        <motion.span
          variants={fadeUpVariants}
          initial={initial}
          animate="visible"
          custom={0}
          className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-white/60 px-4 py-2 text-sm font-medium text-[#1E0D01] backdrop-blur-sm"
        >
          Resources
        </motion.span>

        <h1 className="mt-5 font-heading text-4xl leading-[1.1] font-medium tracking-tight text-[#1E0D01] md:text-6xl">
          <motion.span variants={lineVariants} initial={initial} animate="visible" custom={0} className="block">
            Learn how to earn
          </motion.span>
          <motion.span variants={lineVariants} initial={initial} animate="visible" custom={1} className="block">
            <span className="bg-linear-to-b from-[#FFB347] to-primary bg-clip-text text-transparent">
              more from every room.
            </span>
          </motion.span>
        </h1>

        <motion.p
          variants={fadeUpVariants}
          initial={initial}
          animate="visible"
          custom={CONTENT_DELAY}
          className="mt-6 max-w-xl text-base leading-relaxed text-[#1E0D01]/60 md:text-lg"
        >
          Free guides, tools and articles from the Bookingjini team on direct bookings, OTA commission, pricing and
          revenue.
        </motion.p>

        <motion.div
          variants={fadeUpVariants}
          initial={initial}
          animate="visible"
          custom={CONTENT_DELAY + 0.15}
          className="mt-8 w-full max-w-2xl rounded-3xl bg-[#FBF3EE] pb-3"
        >
          <form
            role="search"
            onSubmit={handleSubmit}
            className="flex items-center gap-3 rounded-2xl bg-white py-2 pr-2 pl-4 shadow-[0_10px_30px_rgba(30,13,1,0.06)]"
          >
            <LuSearch aria-hidden className="h-4 w-4 shrink-0 text-[#1E0D01]/50" />
            <label htmlFor="resources-search" className="sr-only">
              Search articles
            </label>
            <input
              id="resources-search"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search articles, e.g. dynamic pricing"
              className="min-w-0 flex-1 bg-transparent text-sm text-[#1E0D01] outline-none placeholder:text-[#1E0D01]/40"
            />
            <button
              type="submit"
              className="rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-white shadow-[0_8px_20px_rgba(249,117,24,0.3)] transition-colors duration-300 hover:bg-[#1E0D01]"
            >
              Search
            </button>
          </form>

          <nav aria-label="Resource sections" className="mt-3 flex flex-wrap justify-center gap-x-1 gap-y-1 px-3">
            {HERO_LINKS.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="rounded-full px-3 py-1.5 text-xs font-medium text-[#1E0D01]/80 transition-colors duration-300 hover:bg-white hover:text-primary"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </motion.div>
      </div>
    </section>
  );
}
