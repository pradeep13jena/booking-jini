import Link from "next/link";
import { LuArrowRight } from "react-icons/lu";

import { SectionDivider } from "@/components/layout/SectionDivider";
import { Reveal } from "@/components/reusable/Reveal";
import { SectionHeading } from "@/components/reusable/SectionHeading";
import { cn } from "@/lib/utils";
import { Badge, Card, CheckList, ChipCards, Chip, Eyebrow, NumberChip, PillarIntro, Section, SplitHeading } from "../blocks";
import { ChannelDashboard } from "./ChannelDashboard";
import { PmsSyncDiagram } from "./PmsSyncDiagram";
import { SyncPreview } from "./SyncPreview";
import {
  ADD_ON_PRODUCTS,
  CONNECTION_GROUPS,
  CORE_PRODUCT,
  INTRO,
  MORE_CONNECTIONS,
  PMS_SYNC_POINTS,
  PROBLEMS,
  RESOURCES,
  STEPS,
} from "./data";

function Problems() {
  return (
    <Section>
      <SectionHeading
        badge="The problem"
        title="Every extranet you update by hand is a booking at risk"
        description="One missed update on one channel causes errors on another. The manual back-and-forth costs hours, and the mistakes cost revenue."
      />
      <ul className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-3">
        {PROBLEMS.map((problem, i) => {
          const Icon = problem.icon;
          return (
            <li key={problem.title} className="flex">
              <Card index={i} className="flex w-full flex-col">
                <span className="flex size-9 items-center justify-center rounded-lg bg-[#FFF1E6] text-primary">
                  <Icon aria-hidden className="h-4 w-4" />
                </span>
                <h3 className="mt-5 font-heading text-xl font-semibold">{problem.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-[#1E0D01]/60">{problem.description}</p>
                <div className="mt-6 border-t border-black/5 pt-4">
                  <Eyebrow>Fixed by</Eyebrow>
                  <p className="mt-1 text-sm font-medium">{problem.fixedBy}</p>
                </div>
              </Card>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}

// "Live in 1 day": four step cards, the last one's rule is orange
function LiveInOneDay() {
  return (
    <Section>
      <SplitHeading
        badge="How it works"
        title="Live in 1 day"
        description="Our team connects your channels and maps your rooms while you keep running the hotel. You're selling everywhere within a day."
      />
      <ol className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {STEPS.map((step, i) => (
          <li key={step.title} className="flex">
            <Card index={i} className="w-full p-5">
              <div className="flex items-center gap-3">
                <NumberChip n={i + 1} />
                <span className={cn("h-px flex-1", i === STEPS.length - 1 ? "bg-primary" : "bg-black/10")} />
              </div>
              <h3 className="mt-5 text-base font-semibold">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#1E0D01]/60">{step.description}</p>
            </Card>
          </li>
        ))}
      </ol>
    </Section>
  );
}

function Dashboard() {
  return (
    <Section>
      <SectionHeading
        badge="Channel Manager"
        title="Run all your distribution from one screen"
        description="Reach more guests, automate the busywork, price with confidence and see what each channel really earns you."
      />
      <ChannelDashboard />
    </Section>
  );
}

// Dark core product card spans two rows next to the four add-on products
function Products() {
  return (
    <Section>
      <SplitHeading
        badge="5 products"
        title="Reach everywhere. Price every night."
        description="Start with Channel Management. Add the pricing tools when you're ready, they plug into the same login."
      />
      <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        <Card dark className="md:col-span-2 lg:col-span-1 lg:row-span-2">
          <Eyebrow>{CORE_PRODUCT.label}</Eyebrow>
          <h3 className="mt-3 font-heading text-2xl font-semibold md:text-3xl">{CORE_PRODUCT.title}</h3>
          <p className="mt-2 text-sm leading-relaxed text-white/70">{CORE_PRODUCT.description}</p>
          <div className="mt-5 flex flex-wrap gap-2">
            {CORE_PRODUCT.chips.map((chip) => (
              <Chip key={chip} dark>
                {chip}
              </Chip>
            ))}
          </div>
          <CheckList dark items={CORE_PRODUCT.points} className="mt-6" />
        </Card>

        {ADD_ON_PRODUCTS.map((product, i) => (
          <Card key={product.title} index={i + 1}>
            <Eyebrow>{product.label}</Eyebrow>
            <h3 className="mt-3 flex items-center gap-1.5 text-lg font-semibold">
              {product.title}
              <LuArrowRight aria-hidden className="h-4 w-4 shrink-0" />
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#1E0D01]/60">{product.description}</p>
          </Card>
        ))}
      </div>
    </Section>
  );
}

function Connections() {
  return (
    <Section>
      <SplitHeading
        badge="Integrations"
        title="One connection to the whole travel market"
        description="Global OTAs, the Indian players your guests actually use, Google, GDS and wholesalers, all from one Bookingjini account."
      />
      <div className="mt-12">
        <ChipCards groups={CONNECTION_GROUPS} cols={2} />
      </div>
      <Reveal className="mt-4 flex flex-col gap-3 rounded-2xl bg-[#1E0D01] px-5 py-4 text-white sm:px-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm">{MORE_CONNECTIONS.text}</p>
        <Link
          href={MORE_CONNECTIONS.cta.href}
          className="inline-flex shrink-0 items-center gap-1.5 text-sm font-medium text-primary transition-colors hover:text-white"
        >
          {MORE_CONNECTIONS.cta.label}
          <LuArrowRight aria-hidden className="h-4 w-4" />
        </Link>
      </Reveal>
    </Section>
  );
}

function PmsIntegration() {
  return (
    <Section className="grid grid-cols-1 items-center gap-10 md:gap-12 lg:grid-cols-[3fr_2fr] lg:gap-16">
      <Reveal>
        <Badge className="mb-4">PMS integration</Badge>
        <h2 className="font-heading text-3xl font-medium tracking-tight text-[#1E0D01] md:text-4xl lg:text-5xl">
          Already using a PMS? Keep it.
        </h2>
        <p className="mt-5 max-w-xl text-sm leading-relaxed text-[#1E0D01]/60 md:text-base">
          Bookingjini&apos;s Channel Manager and Booking Engine connect to the property management system you already run,
          so you don&apos;t need to switch systems or retrain staff.
        </p>
        <div className="mt-7 rounded-3xl bg-white p-5 shadow-[0_4px_24px_rgba(30,13,1,0.05)] md:p-6">
          <p className="mb-5 text-base font-semibold text-[#1E0D01]">Seamless sync across all channels and your website</p>
          <CheckList items={PMS_SYNC_POINTS} cols={2} />
        </div>
      </Reveal>
      <Reveal from="right">
        <PmsSyncDiagram />
      </Reveal>
    </Section>
  );
}

const COVER_TONE = {
  dark: "bg-[#1E0D01] text-white",
  light: "bg-[#FFF1E6] text-primary",
  primary: "bg-primary text-white",
};

function Resources() {
  return (
    <Section>
      <SplitHeading
        badge="Resources"
        title="Get your channel mix right"
        description="Research and checklists from our revenue team, free to read before you decide."
      />
      <ul className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-3">
        {RESOURCES.map((resource, i) => (
          <Reveal as="li" key={resource.title} index={i} className="flex">
            <Link
              href={resource.href}
              className="group flex w-full flex-col overflow-hidden rounded-3xl bg-white shadow-[0_4px_24px_rgba(30,13,1,0.05)] transition-shadow duration-300 hover:shadow-[0_12px_36px_rgba(30,13,1,0.1)]"
            >
              <div className={cn("flex h-32 flex-col justify-end p-5 sm:h-36 sm:p-6", COVER_TONE[resource.tone])}>
                <p className="font-heading text-4xl leading-none font-semibold">{resource.cover}</p>
                <p className="mt-1 text-[10px] font-medium tracking-[0.14em] uppercase opacity-80">{resource.kind}</p>
              </div>
              <div className="flex flex-1 flex-col p-5 sm:p-6">
                <p className="flex-1 font-heading text-lg font-semibold text-[#1E0D01]">{resource.title}</p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-primary">
                  {resource.cta}
                  <LuArrowRight aria-hidden className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                </span>
              </div>
            </Link>
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}

// Pillar 02: Channel Manager and pricing tools. The "Next pillar" card comes from PillarExplorer.
export function DistributePillar() {
  return (
    <>
      <PillarIntro
        index={2}
        reverse
        eyebrow={INTRO.eyebrow}
        title="Fill more rooms on every channel. Update just once."
        description={INTRO.description}
        features={INTRO.features}
        visual={<SyncPreview />}
      />
      <SectionDivider />
      <Problems />
      <SectionDivider />
      <LiveInOneDay />
      <SectionDivider />
      <Dashboard />
      <SectionDivider />
      <Products />
      <SectionDivider />
      <Connections />
      <SectionDivider />
      <PmsIntegration />
      <SectionDivider />
      <Resources />
    </>
  );
}
