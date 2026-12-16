import type { ReactNode } from "react";
import { LuCheck } from "react-icons/lu";

import { ArrowPillLink } from "@/components/PillLinks";
import { Reveal } from "@/components/reusable/Reveal";
import { cn } from "@/lib/utils";

// Building blocks shared by the four pillar sections of the Platform page.
// Pillar files compose these; one-off visuals live in each pillar's folder.

export const pad = (n: number) => String(n).padStart(2, "0");

/* --------------------------------- Layout --------------------------------- */

export function Section({ children, className, id }: { children: ReactNode; className?: string; id?: string }) {
  return (
    <section id={id} className={cn("container px-5 py-12 sm:px-6 md:py-16 lg:py-24", className)}>
      {children}
    </section>
  );
}

// Badge pill used above section titles (left-aligned variant of SectionHeading's badge)
export function Badge({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border border-black/10 bg-white/60 px-3 py-1 text-xs font-medium text-[#1E0D01]",
        className
      )}
    >
      {children}
    </span>
  );
}

// Title on the left, description on the right (stacks on mobile)
export function SplitHeading({ badge, title, description }: { badge?: string; title: ReactNode; description?: string }) {
  return (
    <Reveal className="grid grid-cols-1 items-end gap-6 lg:grid-cols-2 lg:gap-14">
      <div>
        {badge && <Badge className="mb-4">{badge}</Badge>}
        <h2 className="max-w-xl font-heading text-3xl font-medium tracking-tight text-[#1E0D01] md:text-4xl lg:text-5xl">{title}</h2>
      </div>
      {description && <p className="max-w-lg text-sm leading-relaxed text-[#1E0D01]/60 md:text-base">{description}</p>}
    </Reveal>
  );
}

/* ---------------------------------- Atoms --------------------------------- */

// Small orange uppercase label ("MUST HAVE 1", "FIXED BY", "BEST RATE TODAY")
export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <p className={cn("text-[11px] font-medium tracking-[0.14em] text-primary uppercase md:text-xs", className)}>{children}</p>
  );
}

export function NumberChip({ n, active, className }: { n: number | string; active?: boolean; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex size-8 shrink-0 items-center justify-center rounded-lg text-xs font-medium",
        active ? "bg-primary text-white" : "bg-[#FFF1E6] text-primary",
        className
      )}
    >
      {typeof n === "number" ? pad(n) : n}
    </span>
  );
}

export function Chip({ children, dark, className }: { children: ReactNode; dark?: boolean; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-3 py-1.5 text-xs font-medium whitespace-nowrap",
        dark ? "border-white/10 bg-white/10 text-white" : "border-black/5 bg-white text-[#1E0D01]",
        className
      )}
    >
      {children}
    </span>
  );
}

// White card by default; `dark` gives the brown highlight card
export function Card({
  children,
  dark,
  className,
  index = 0,
}: {
  children: ReactNode;
  dark?: boolean;
  className?: string;
  index?: number;
}) {
  return (
    <Reveal
      index={index}
      className={cn(
        "rounded-3xl p-5 sm:p-6 md:p-7",
        dark ? "bg-[#1E0D01] text-white" : "bg-white text-[#1E0D01] shadow-[0_4px_24px_rgba(30,13,1,0.05)]",
        className
      )}
    >
      {children}
    </Reveal>
  );
}

export type CheckItem = { title: string; description?: string };

// Orange tick list; items may carry a muted second line
export function CheckList({
  items,
  dark,
  cols = 1,
  className,
}: {
  items: (CheckItem | string)[];
  dark?: boolean;
  cols?: 1 | 2;
  className?: string;
}) {
  return (
    <ul className={cn("grid gap-4", cols === 2 && "sm:grid-cols-2", className)}>
      {items.map((raw) => {
        const item = typeof raw === "string" ? { title: raw } : raw;
        return (
          <li key={item.title} className="flex items-start gap-3">
            <span className="mt-0.5 flex size-4.5 shrink-0 items-center justify-center rounded-full bg-primary text-white">
              <LuCheck aria-hidden className="h-2.5 w-2.5" strokeWidth={3.5} />
            </span>
            <span>
              <span className={cn("block text-sm font-medium", dark ? "text-white" : "text-[#1E0D01]")}>{item.title}</span>
              {item.description && (
                <span className={cn("mt-0.5 block text-xs leading-relaxed md:text-sm", dark ? "text-white/60" : "text-[#1E0D01]/60")}>
                  {item.description}
                </span>
              )}
            </span>
          </li>
        );
      })}
    </ul>
  );
}

export type Stat = { value: string; label: string; accent?: boolean };

// Row of figures split by thin rules ("63% research hotels online | 29% ...")
export function StatRow({ stats, dark, className }: { stats: Stat[]; dark?: boolean; className?: string }) {
  return (
    <dl className={cn("grid gap-3 sm:gap-4", className)} style={{ gridTemplateColumns: `repeat(${stats.length}, minmax(0, 1fr))` }}>
      {stats.map((stat, i) => (
        <div key={stat.label} className={cn(i > 0 && "border-l pl-3 sm:pl-4", dark ? "border-white/15" : "border-black/10")}>
          <dt className="sr-only">{stat.label}</dt>
          <dd
            className={cn(
              "font-heading text-xl font-semibold tracking-tight sm:text-2xl md:text-3xl",
              stat.accent ? "text-primary" : dark ? "text-white" : "text-[#1E0D01]"
            )}
          >
            {stat.value}
          </dd>
          <dd className={cn("mt-1 text-xs leading-snug", dark ? "text-white/60" : "text-[#1E0D01]/60")}>{stat.label}</dd>
        </div>
      ))}
    </dl>
  );
}

export function DemoButton({ text = "Book a Demo", href = "/contact" }: { text?: string; href?: string }) {
  return <ArrowPillLink text={text} href={href} />;
}

// "● LIVE PREVIEW ........ Sample data" frame around product mockups
export function PreviewFrame({
  children,
  dark,
  label = "Live preview",
  className,
}: {
  children: ReactNode;
  dark?: boolean;
  label?: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "rounded-3xl p-4 sm:p-5 md:p-6",
        dark ? "bg-[#1E0D01] text-white" : "bg-white text-[#1E0D01] shadow-[0_20px_60px_rgba(30,13,1,0.08)]",
        className
      )}
    >
      <div className="mb-4 flex items-center justify-between gap-3 text-[11px]">
        <span className="flex items-center gap-2 font-medium tracking-[0.14em] text-primary uppercase">
          <span className="size-1.5 animate-pulse rounded-full bg-primary" />
          {label}
        </span>
        <span className={dark ? "text-white/60" : "text-[#1E0D01]/60"}>Sample data</span>
      </div>
      {children}
    </div>
  );
}

/* -------------------------------- Sections -------------------------------- */

export type Feature = { title: string; description: string };

// Opening block of each pillar: copy + 2×2 feature cards on one side, a live visual on the other
export function PillarIntro({
  index,
  eyebrow,
  title,
  description,
  features,
  visual,
  reverse,
}: {
  index: number;
  eyebrow: string;
  title: ReactNode;
  description: string;
  features: Feature[];
  visual: ReactNode;
  // Visual on the left (Distribute, Retain)
  reverse?: boolean;
}) {
  return (
    <Section className="grid grid-cols-1 items-center gap-10 md:gap-12 lg:grid-cols-2 lg:gap-16">
      <div className={cn(reverse && "lg:order-2")}>
        <Reveal className="flex items-center gap-3">
          <NumberChip n={index} />
          <Eyebrow>{eyebrow}</Eyebrow>
        </Reveal>
        <Reveal index={1}>
          <h2 className="mt-5 font-heading text-3xl leading-[1.1] font-medium tracking-tight text-[#1E0D01] sm:text-4xl md:text-5xl">
            {title}
          </h2>
          <p className="mt-5 max-w-xl text-sm leading-relaxed text-[#1E0D01]/60 md:text-base">{description}</p>
        </Reveal>
        <ul className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2">
          {features.map((feature, i) => (
            <Reveal as="li" key={feature.title} index={i} className="rounded-2xl bg-white p-4 shadow-[0_4px_24px_rgba(30,13,1,0.05)]">
              <p className="text-sm font-semibold text-[#1E0D01]">{feature.title}</p>
              <p className="mt-1 text-xs leading-relaxed text-[#1E0D01]/60 md:text-sm">{feature.description}</p>
            </Reveal>
          ))}
        </ul>
        <Reveal index={2} className="mt-7">
          <DemoButton />
        </Reveal>
      </div>
      <Reveal from={reverse ? "left" : "right"} className={cn(reverse && "lg:order-1")}>
        {visual}
      </Reveal>
    </Section>
  );
}

export type NumberedItem = { title: string; description: string; quote?: string; value?: string };

// Grid of cards with a number chip (or a big orange value), one card can be the dark highlight
export function NumberedCards({
  items,
  cols = 3,
  highlight,
  numbered = true,
}: {
  items: NumberedItem[];
  cols?: 2 | 3 | 4 | 5;
  highlight?: number;
  numbered?: boolean;
}) {
  const grid = { 2: "md:grid-cols-2", 3: "md:grid-cols-3", 4: "sm:grid-cols-2 lg:grid-cols-4", 5: "sm:grid-cols-2 lg:grid-cols-5" }[cols];
  return (
    <ul className={cn("grid grid-cols-1 gap-4", grid)}>
      {items.map((item, i) => {
        const dark = i === highlight;
        return (
          <li key={item.title} className="flex">
            <Card dark={dark} index={i} className="w-full p-5 md:p-6">
              {item.value ? (
                <p className="font-heading text-3xl font-medium tracking-tight text-primary sm:text-4xl md:text-5xl">{item.value}</p>
              ) : (
                numbered && <NumberChip n={i + 1} active={dark} />
              )}
              <h3 className={cn("font-heading text-lg font-semibold md:text-xl", item.value ? "mt-3" : numbered ? "mt-5" : "")}>
                {item.title}
              </h3>
              {item.quote && <p className="mt-2 text-sm font-medium text-primary">“{item.quote}”</p>}
              <p className={cn("mt-2 text-sm leading-relaxed", dark ? "text-white/70" : "text-[#1E0D01]/60")}>
                {item.description}
              </p>
            </Card>
          </li>
        );
      })}
    </ul>
  );
}

export type LabelItem = { label: string; title: string; description: string };

// Cards led by an orange label ("ASSISTED BOOKING", "MUST HAVE 1")
export function LabelCards({ items, cols = 3 }: { items: LabelItem[]; cols?: 2 | 3 }) {
  return (
    <ul className={cn("grid grid-cols-1 gap-4", cols === 2 ? "md:grid-cols-2" : "md:grid-cols-3")}>
      {items.map((item, i) => (
        <li key={item.title} className="flex">
          <Card index={i} className="w-full">
            <Eyebrow>{item.label}</Eyebrow>
            <h3 className="mt-3 font-heading text-xl font-semibold text-[#1E0D01] md:text-2xl">{item.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-[#1E0D01]/60">{item.description}</p>
          </Card>
        </li>
      ))}
    </ul>
  );
}

export type TimelineStep = { label: string; title: string; description: string; product?: string };

// "How it works" rail: dots on a line, last step is the filled one, optional "What this fixes" box
export function Timeline({ steps, fixes }: { steps: TimelineStep[]; fixes?: Feature[] }) {
  return (
    <>
      <ol className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
        {steps.map((step, i) => {
          const last = i === steps.length - 1;
          return (
            <Reveal as="li" key={step.title} index={i}>
              <div className="flex items-center gap-2">
                <span className={cn("size-3 shrink-0 rounded-full border-2 border-primary", last && "bg-primary")} />
                <span className="h-px flex-1 bg-black/10" />
              </div>
              <Eyebrow className="mt-3">{step.label}</Eyebrow>
              <h3 className="mt-2 font-heading text-xl font-semibold text-[#1E0D01]">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#1E0D01]/60">{step.description}</p>
              {step.product && <p className="mt-3 text-xs font-medium text-primary">{step.product}</p>}
            </Reveal>
          );
        })}
      </ol>
      {fixes && (
        <Card className="mt-10">
          <p className="text-[11px] font-medium tracking-[0.14em] text-[#1E0D01]/50 uppercase">What this fixes</p>
          <ul className="mt-4 grid grid-cols-1 gap-5 md:grid-cols-3">
            {fixes.map((fix) => (
              <li key={fix.title}>
                <p className="text-sm font-semibold text-[#1E0D01]">{fix.title}</p>
                <p className="mt-1 text-xs leading-relaxed text-[#1E0D01]/60 md:text-sm">{fix.description}</p>
              </li>
            ))}
          </ul>
        </Card>
      )}
    </>
  );
}

export type ChipGroup = { title: string; caption?: string; chips: string[] };

// Integration-style cards: title + small right caption + a wrap of chips
export function ChipCards({ groups, cols = 3 }: { groups: ChipGroup[]; cols?: 2 | 3 | 4 }) {
  const grid = { 2: "md:grid-cols-2", 3: "md:grid-cols-3", 4: "sm:grid-cols-2 lg:grid-cols-4" }[cols];
  return (
    <ul className={cn("grid grid-cols-1 gap-4", grid)}>
      {groups.map((group, i) => (
        <li key={group.title} className="flex">
          <Card index={i} className="w-full p-5">
            <div className="flex items-start justify-between gap-3">
              <h3 className="text-base font-semibold text-[#1E0D01]">{group.title}</h3>
              {group.caption && (
                <span className="shrink-0 text-[11px] tracking-wide text-[#1E0D01]/50 uppercase">{group.caption}</span>
              )}
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              {group.chips.map((chip) => (
                <Chip key={chip} className="bg-[#F7F3EF]">
                  {chip}
                </Chip>
              ))}
            </div>
          </Card>
        </li>
      ))}
    </ul>
  );
}

// Phone outline with a caption underneath, used for the app/guest screen trios
export function Phone({ title, description, children }: { title: string; description: string; children: ReactNode }) {
  return (
    <figure>
      <div className="mx-auto w-full max-w-[280px] rounded-[2.25rem] border-[7px] border-[#1E0D01] bg-white p-4 shadow-[0_20px_50px_rgba(30,13,1,0.12)]">
        <div className="min-h-[360px] text-[#1E0D01]">{children}</div>
      </div>
      <figcaption className="mx-auto mt-5 max-w-[280px]">
        <p className="font-heading text-lg font-semibold text-[#1E0D01]">{title}</p>
        <p className="mt-1 text-sm leading-relaxed text-[#1E0D01]/60">{description}</p>
      </figcaption>
    </figure>
  );
}

// Big dark rounded panel (spotlights, the guest-for-life maths, group dashboard)
export function DarkPanel({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <Reveal className={cn("overflow-hidden rounded-3xl bg-[#1E0D01] p-5 text-white sm:rounded-4xl sm:p-6 md:p-10", className)}>{children}</Reveal>
  );
}
