"use client";

import { useEffect, useState } from "react";
import { LuArrowUp } from "react-icons/lu";

import { cn } from "@/lib/utils";

const SHOW_AFTER_PX = 400;

// Bottom-right "back to top" button; appears once the page is scrolled a bit.
// Mirrors the WhatsApp button's size/offsets on the opposite side.
export function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > SHOW_AFTER_PX);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const toTop = () => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
  };

  return (
    <button
      type="button"
      onClick={toTop}
      aria-label="Back to top"
      title="Back to top"
      tabIndex={visible ? 0 : -1}
      aria-hidden={!visible}
      className={cn(
        "fixed right-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-40 flex size-13 items-center justify-center rounded-full bg-linear-to-b from-[#FF8A2A] to-[#F26A0C] text-white shadow-[0_10px_28px_rgba(249,115,22,0.35)] transition-all duration-300 hover:scale-110 focus-visible:ring-4 focus-visible:ring-primary/30 focus-visible:outline-none md:right-6 md:bottom-6 md:size-14",
        visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"
      )}
    >
      <LuArrowUp aria-hidden className="size-6 md:size-7" />
    </button>
  );
}
