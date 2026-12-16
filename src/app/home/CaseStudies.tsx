"use client";

import { motion, useReducedMotion } from "framer-motion";
import { FaQuoteRight, FaStar } from "react-icons/fa";

import { AnimatedButton } from "@/components/AnimatedButton";
import { Placeholder } from "./Placeholder";
import { Reveal } from "@/components/reusable/Reveal";
import { SectionHeading } from "@/components/reusable/SectionHeading";

interface Testimonial {
  initials: string;
  name: string;
  quote: string;
  meta?: string;
}

const TESTIMONIALS: Testimonial[] = [
  {
    initials: "PR",
    name: "Pranavam Resort & Spa",
    quote:
      "The start of my interaction with company staff was good. I really liked their professionalism. The training part went well although punctuality was an issue. In hospitality industry responsiveness is very important. With assigned Account Manager to my business, I must say changed drastically and all the praise for her attitude, professionalism and responsiveness.",
  },
  {
    initials: "HF",
    name: "Hill Fort Hotel And Resort",
    quote:
      "Best channel manager and booking engine! Overall, a great experience. The onboarding was completed in just 3 hours. My Account Manager coordinated everything very well and explained the software in a simple and easy-to-understand manner. Highly recommended!",
  },
  {
    initials: "KH",
    name: "Kasauli Hills",
    quote:
      "I am a hotel owner from Kasauli, and I have been using BookingJini products for the past nine months. My experience has been very positive, particularly in terms of training and customer support. The team has been consistently helpful and responsive. I would strongly recommend BookingJini to my fellow hoteliers.",
    meta: "Hotel owner · Kasauli",
  },
];

// Before/after bars grow up from the baseline when scrolled into view
function GrowthChart() {
  const reduceMotion = useReducedMotion();
  const grow = (delay: number) => ({
    initial: reduceMotion ? false : { scaleY: 0 },
    whileInView: { scaleY: 1 },
    viewport: { once: true, amount: 0.6 },
    transition: { duration: 0.9, delay, ease: [0.65, 0, 0.35, 1] as const },
  });

  return (
    <div className="relative mt-10">
      <div className="relative flex h-48 items-end justify-between border-b border-white/10">
        <div className="flex w-[30%] flex-col items-start">
          <span className="mb-2 text-sm text-white/70">₹40 L</span>
          <motion.span
            {...grow(0.1)}
            className="block h-6 w-full origin-bottom rounded-t-lg bg-white/15"
          />
        </div>

        {/* Curved growth arrow between the bars */}
        <svg
          aria-hidden
          viewBox="0 0 140 90"
          className="absolute bottom-6 left-[32%] w-[34%] text-primary"
          fill="none"
        >
          <path
            d="M2 82 C 50 82, 70 20, 132 8"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <path
            d="M122 4 L133 8 L125 16"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>

        <div className="flex h-full w-[30%] flex-col items-end justify-end">
          <span className="mb-2 font-heading text-lg font-bold sm:text-xl">₹2.4 Cr</span>
          <motion.span
            {...grow(0.4)}
            className="block h-[80%] w-full origin-bottom rounded-t-lg bg-linear-to-b from-[#FF8A2A] to-[#E0560B]"
          />
        </div>
      </div>
      <div className="mt-3 flex justify-between text-xs">
        <span className="w-[30%] text-center text-white/60">Before</span>
        <span className="w-[30%] text-center font-semibold">After</span>
      </div>
    </div>
  );
}

export function CaseStudies() {
  return (
    <section className="w-full">
      <div className="container px-6 py-12 md:py-16 lg:py-20">
        <SectionHeading
          badge="Customer results"
          icon={<FaStar className="h-3.5 w-3.5 text-primary" />}
          title="Real hotels. Real rupees."
        />

        <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2">
          {/* Case study */}
          <Reveal>
            <div className="relative flex h-full flex-col overflow-hidden rounded-3xl bg-[#1E0D01] p-6 text-white sm:p-7 md:p-8">
              <div
                aria-hidden
                className="pointer-events-none absolute -top-20 -right-20 size-72 rounded-full bg-primary/30 blur-3xl"
              />

              <p className="relative text-xs font-semibold tracking-[0.15em] text-primary uppercase">
                Case study
              </p>
              <h3 className="relative mt-3 max-w-sm font-sans text-2xl leading-tight font-bold sm:text-3xl md:text-4xl">
                From ₹40 lakh to ₹2.4 crore in website bookings.
              </h3>
              <p className="relative mt-4 max-w-md text-sm leading-relaxed text-white/70">
                <Placeholder>A mid-sized hotel</Placeholder> grew its direct
                revenue 6x by using the Bookingjini booking engine, website and
                CRM together.
              </p>

              <div className="relative mt-auto">
                <GrowthChart />
              </div>

              <AnimatedButton
                text="Read how they did it"
                href="/customer-case-studies"
                colorDirection="left"
                className="relative mt-8 w-full justify-center py-3 font-semibold sm:w-auto sm:self-start sm:py-2.5 shadow-[0_10px_28px_rgba(249,115,22,0.35)]"
              />
            </div>
          </Reveal>

          {/* Testimonials */}
          <div className="flex flex-col gap-4">
            {TESTIMONIALS.map((t, i) => (
              <Reveal key={t.initials} index={i + 1} className="flex-1">
                <figure className="relative flex h-full flex-col rounded-3xl bg-white p-5 sm:p-6">
                  <FaQuoteRight
                    aria-hidden
                    className="absolute top-6 right-6 h-6 w-6 text-black/10"
                  />
                  <div
                    className="flex gap-1 text-primary"
                    role="img"
                    aria-label="5 out of 5 stars"
                  >
                    {Array.from({ length: 5 }).map((_, s) => (
                      <FaStar key={s} className="h-3 w-3" />
                    ))}
                  </div>

                  <blockquote className="mt-4 pr-8 text-sm leading-relaxed text-[#1E0D01]">
                    &ldquo;{t.quote}&rdquo;
                  </blockquote>

                  <figcaption className="mt-auto flex items-center gap-3 border-t border-black/5 pt-4">
                    <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-[#1E0D01] text-xs font-semibold text-white">
                      {t.initials}
                    </span>
                    <span>
                      <span className="block text-sm font-semibold text-[#1E0D01]">
                        {t.name}
                      </span>
                      {t.meta && (
                        <span className="block text-xs text-[#1E0D01]/60">
                          {t.meta}
                        </span>
                      )}
                    </span>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
