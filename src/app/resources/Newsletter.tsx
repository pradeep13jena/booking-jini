"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { LuArrowRight, LuCheck, LuChevronRight } from "react-icons/lu";

import { cn } from "@/lib/utils";
import { NEWSLETTER } from "./data";

type Status = "idle" | "submitting" | "done" | "error";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// TODO: send to the email provider once chosen (e.g. a /api/newsletter route).
// Kept as one function so the form itself doesn't change when it's wired up.
async function subscribe(input: { name: string; email: string }): Promise<void> {
  void input; // unused until the provider is wired up
  await new Promise((resolve) => setTimeout(resolve, 600));
}

const inputClass =
  "mt-1.5 w-full rounded-xl border border-black/5 bg-[#F7F3EF] px-4 py-3 text-sm text-[#1E0D01] outline-none transition-colors placeholder:text-[#1E0D01]/40 focus:border-primary focus:bg-white";

export function Newsletter() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();

    if (!name) return setError("Please enter your name.");
    if (!EMAIL_PATTERN.test(email)) return setError("Please enter a valid work email.");

    setError("");
    setStatus("submitting");
    try {
      await subscribe({ name, email });
      setStatus("done");
    } catch {
      setStatus("error");
      setError("Something went wrong. Please try again.");
    }
  }

  return (
    <div id="newsletter" className="grid scroll-mt-24 grid-cols-1 gap-3 rounded-3xl bg-[#1E0D01] p-2 md:grid-cols-2">
      <div className="flex flex-col justify-center p-5 text-white md:p-8">
        <h2 className="font-heading text-3xl leading-tight font-medium tracking-tight md:text-4xl">
          One revenue tip a week. <span className="text-primary">Straight to your inbox.</span>
        </h2>
        <p className="mt-4 text-sm leading-relaxed text-white/70">
          Join{" "}
          <span className="rounded bg-white/10 px-1.5 py-0.5 font-medium text-white">{NEWSLETTER.subscriberCount}</span>{" "}
          hoteliers who get practical ideas on pricing, OTAs and direct bookings every week.
        </p>
        <ul className="mt-6 space-y-2.5">
          {NEWSLETTER.points.map((point) => (
            <li key={point} className="flex items-center gap-2.5 text-sm text-white/80">
              <span className="flex size-4.5 shrink-0 items-center justify-center rounded-full bg-primary">
                <LuCheck aria-hidden className="h-3 w-3" strokeWidth={3} />
              </span>
              {point}
            </li>
          ))}
        </ul>
      </div>

      <div className="rounded-2xl bg-white p-5 md:p-6">
        {status === "done" ? (
          <div role="status" className="flex h-full flex-col items-center justify-center py-10 text-center">
            <span className="flex size-12 items-center justify-center rounded-full bg-primary text-white">
              <LuCheck className="h-6 w-6" strokeWidth={3} />
            </span>
            <p className="mt-4 font-heading text-xl font-medium text-[#1E0D01]">You&apos;re subscribed</p>
            <p className="mt-1 text-sm text-[#1E0D01]/60">Your first revenue tip lands next week.</p>
          </div>
        ) : (
          <form noValidate onSubmit={handleSubmit}>
            <label className="block text-xs font-medium text-[#1E0D01]/80">
              Your name
              <input name="name" autoComplete="name" placeholder="Priya Sharma" className={inputClass} />
            </label>
            <label className="mt-4 block text-xs font-medium text-[#1E0D01]/80">
              Work email
              <input name="email" type="email" autoComplete="email" placeholder="you@yourhotel.com" className={inputClass} />
            </label>

            {error && (
              <p role="alert" className="mt-3 text-xs text-red-600">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={status === "submitting"}
              className={cn(
                "mt-5 flex w-full items-center justify-center gap-1 rounded-full bg-primary py-3.5 text-sm font-semibold text-white shadow-[0_10px_28px_rgba(249,115,22,0.3)] transition-colors duration-300 hover:bg-[#1E0D01]",
                status === "submitting" && "cursor-wait opacity-70"
              )}
            >
              {status === "submitting" ? "Subscribing…" : "Subscribe"}
              <LuChevronRight className="h-4 w-4" />
            </button>
            <p className="mt-3 text-center text-[11px] text-[#1E0D01]/50">
              By subscribing you agree to our privacy policy.
            </p>
          </form>
        )}

        <p className="mt-5 border-t border-black/5 pt-4 text-center text-xs text-[#1E0D01]/70">
          Want numbers for your hotel?{" "}
          <Link href="/contact" className="inline-flex items-center gap-0.5 font-medium text-primary hover:underline">
            Get a free revenue check <LuArrowRight className="h-3 w-3" />
          </Link>
        </p>
      </div>
    </div>
  );
}
