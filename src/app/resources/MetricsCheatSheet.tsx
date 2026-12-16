import { Reveal } from "@/components/reusable/Reveal";
import { SectionHeading } from "@/components/reusable/SectionHeading";
import { METRICS } from "./data";

export function MetricsCheatSheet() {
  return (
    <section id="metrics" className="w-full scroll-mt-24">
      <div className="container px-6 py-12 md:py-16 lg:py-20">
        <SectionHeading
          badge="Cheat sheet"
          title={
            <>
              Hotel metrics every
              <br className="hidden md:block" /> owner should know
            </>
          }
          description="The numbers behind every pricing and channel decision, with the formula for each."
        />

        <div className="mx-auto mt-10 grid max-w-5xl grid-cols-1 gap-3 md:grid-cols-2">
          {METRICS.map((column, col) => (
            <Reveal key={col} index={col}>
              <dl className="flex h-full flex-col gap-6 rounded-3xl bg-white p-5 md:p-6">
                {column.map((metric) => (
                  <div key={metric.name}>
                    <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                      <dt className="font-heading text-xl font-medium text-[#1E0D01]">{metric.name}</dt>
                      <dd className="text-xs text-[#1E0D01]/60">{metric.description}</dd>
                    </div>
                    <dd className="mt-2 rounded-lg bg-[#FDF0E6] px-3 py-2 font-mono text-xs text-[#C2410C]">
                      {metric.formula}
                    </dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
