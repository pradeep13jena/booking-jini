import Link from "next/link";
import { LuArrowRight } from "react-icons/lu";

import { Reveal } from "@/components/reusable/Reveal";
import { SectionHeading } from "@/components/reusable/SectionHeading";
import { cn } from "@/lib/utils";
import { GUIDES, type GuideTone } from "./data";

// Tile colour, icon chip and label colour per tone
const TONES: Record<GuideTone, { tile: string; chip: string; label: string }> = {
  dark: { tile: "bg-[#1E0D01]", chip: "bg-white/10 text-white", label: "text-white" },
  brown: { tile: "bg-[#3A2418]", chip: "bg-white/10 text-white", label: "text-white" },
  peach: { tile: "bg-[#FDE6D6]", chip: "bg-white text-primary", label: "text-primary" },
  orange: { tile: "bg-primary", chip: "bg-white/20 text-white", label: "text-white" },
};

export function GoDeeper() {
  return (
    <section id="guides" className="w-full scroll-mt-24">
      <div className="container px-6 py-12 md:py-16 lg:py-20">
        <SectionHeading
          badge="Guides, reports & webinars"
          title="Go deeper"
          description="Free downloads and sessions to help your team grow direct bookings."
        />

        <ul className="mx-auto mt-10 grid max-w-5xl grid-cols-1 gap-4 md:grid-cols-2">
          {GUIDES.map(({ icon: Icon, tone, tileLabel, type, suggested, title, description, cta }, i) => {
            const t = TONES[tone];
            return (
              <Reveal as="li" key={title} index={i % 2}>
                <Link href={cta.href} className="group grid h-full grid-cols-[7.5rem_1fr] gap-2 sm:grid-cols-[9rem_1fr]">
                  <div className={cn("flex flex-col justify-between rounded-2xl p-4", t.tile)}>
                    <span className={cn("flex size-10 items-center justify-center rounded-xl", t.chip)}>
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className={cn("mt-10 text-[10px] font-semibold tracking-[0.12em] uppercase", t.label)}>
                      {tileLabel}
                    </span>
                  </div>

                  <div className="flex flex-col rounded-2xl bg-white p-4 transition-shadow duration-300 group-hover:shadow-[0_16px_40px_rgba(30,13,1,0.08)]">
                    <p className="flex flex-wrap items-center gap-2 text-xs font-medium text-primary">
                      {type}
                      {/* Placeholder asset the client hasn't confirmed yet */}
                      {suggested && (
                        <span className="rounded-full bg-[#FDE6D6] px-2 py-0.5 text-[10px] text-[#C2410C]">Suggested asset</span>
                      )}
                    </p>
                    <h3 className="mt-2 font-heading text-lg leading-snug font-medium text-[#1E0D01]">{title}</h3>
                    <p className="mt-2 flex-1 text-xs leading-relaxed text-[#1E0D01]/60">{description}</p>
                    <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-primary">
                      {cta.label}
                      <LuArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
