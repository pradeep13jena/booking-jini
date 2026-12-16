import Link from "next/link";
import { LuArrowRight, LuPlay } from "react-icons/lu";

import { AnimatedButton } from "@/components/AnimatedButton";
import { Reveal } from "@/components/reusable/Reveal";
import { cn } from "@/lib/utils";
import { REVENUE_SERIES } from "./data";

export function RevenueSeries() {
  const { title, description, totalWeeks, cta, weeks } = REVENUE_SERIES;
  const published = weeks.filter((week) => week.href).length;
  // Newest published lesson gets the highlighted row
  const latestWeek = Math.max(0, ...weeks.filter((week) => week.href).map((week) => week.week));

  return (
    <section id="series" className="w-full scroll-mt-24">
      <div className="container px-6 py-12 md:py-16 lg:py-20">
        <Reveal>
          <div className="grid grid-cols-1 gap-3 rounded-3xl bg-[#1E0D01] p-2 lg:grid-cols-2">
            <div className="flex flex-col p-5 text-white md:p-8">
              <span className="inline-flex items-center gap-2 self-start rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium">
                <span className="flex size-4 items-center justify-center rounded-full bg-primary">
                  <LuPlay aria-hidden className="h-2 w-2 fill-current" />
                </span>
                Learning series
              </span>
              <h2 className="mt-5 font-heading text-3xl leading-tight font-medium tracking-tight md:text-4xl">{title}</h2>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-white/70">{description}</p>

              <div className="mt-6 flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-4">
                <p className="font-heading text-4xl font-medium">
                  {published}
                  <span className="text-primary">/{totalWeeks}</span>
                </p>
                <div className="flex-1">
                  <div
                    role="progressbar"
                    aria-valuemin={0}
                    aria-valuemax={totalWeeks}
                    aria-valuenow={published}
                    aria-label="Lessons published"
                    className="h-1 overflow-hidden rounded-full bg-white/10"
                  >
                    <div className="h-full rounded-full bg-primary" style={{ width: `${(published / totalWeeks) * 100}%` }} />
                  </div>
                  <p className="mt-2 text-xs text-white/60">
                    {published} of {totalWeeks} weeks published
                  </p>
                </div>
              </div>

              <AnimatedButton
                text={cta.label}
                href={cta.href}
                colorDirection="left"
                className="mt-6 self-start font-semibold shadow-[0_10px_28px_rgba(249,115,22,0.35)]"
              />
            </div>

            <ol className="flex flex-col gap-1 rounded-2xl bg-white p-2 sm:p-3">
              {weeks.map((week) => {
                const label = String(week.week).padStart(2, "0");
                const highlight = week.week === latestWeek;
                const row = (
                  <>
                    <span
                      className={cn(
                        "flex size-9 shrink-0 items-center justify-center rounded-lg text-sm font-medium",
                        highlight ? "bg-primary text-white" : "bg-[#F7F3EF] text-[#1E0D01]/50"
                      )}
                    >
                      {label}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-[10px] font-medium tracking-[0.12em] text-[#1E0D01]/40 uppercase">
                        Week {label}
                      </span>
                      <span className={cn("block text-sm font-medium", week.href ? "text-[#1E0D01]" : "text-[#1E0D01]/50")}>
                        {week.title}
                      </span>
                    </span>
                    {week.href ? (
                      <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-primary px-3 py-1 text-xs font-semibold text-white">
                        Read now <LuArrowRight className="h-3 w-3" />
                      </span>
                    ) : (
                      <span className="shrink-0 rounded-full bg-[#F7F3EF] px-3 py-1 text-xs text-[#1E0D01]/50">Coming soon</span>
                    )}
                  </>
                );

                return (
                  <li key={week.week}>
                    {week.href ? (
                      <Link
                        href={week.href}
                        className={cn(
                          "flex items-center gap-2.5 rounded-xl p-2.5 transition-colors duration-300 sm:gap-3 sm:p-3",
                          highlight ? "bg-[#FDE6D6]" : "hover:bg-[#FBF3EE]"
                        )}
                      >
                        {row}
                      </Link>
                    ) : (
                      <div className="flex items-center gap-2.5 p-2.5 sm:gap-3 sm:p-3">{row}</div>
                    )}
                  </li>
                );
              })}
            </ol>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
