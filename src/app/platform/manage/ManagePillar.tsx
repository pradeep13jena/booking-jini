import Link from "next/link";
import { LuArrowRight, LuLock } from "react-icons/lu";

import { SectionDivider } from "@/components/layout/SectionDivider";
import { Reveal } from "@/components/reusable/Reveal";
import { SectionHeading } from "@/components/reusable/SectionHeading";
import {
  Card,
  CheckList,
  Chip,
  ChipCards,
  DarkPanel,
  Eyebrow,
  NumberChip,
  Phone,
  PillarIntro,
  Section,
  SplitHeading,
  Timeline,
} from "../blocks";
import { EVERY_TEAM, GROUPS, HOW_IT_WORKS, INTEGRATIONS, INTRO, KEY_FEATURES, PMS_APP } from "./data";
import { ArrivalsBoard, BillingScreen, GlanceScreen, GroupDashboard, RatesScreen, TapeChartPreview } from "./visuals";

// Pillar 03: PMS, every team, the app, chains and integrations. Copy lives in ./data.ts
export function ManagePillar() {
  return (
    <>
      <PillarIntro
        index={3}
        eyebrow={INTRO.eyebrow}
        title="Run your whole hotel on one system. From check-in to night audit."
        description={INTRO.description}
        features={INTRO.features}
        visual={<TapeChartPreview />}
      />
      <SectionDivider />

      {/* One booking flowing through every team */}
      <Section>
        <SplitHeading badge={HOW_IT_WORKS.badge} title="One booking. Every team. No re-typing." description={HOW_IT_WORKS.description} />
        <Timeline steps={HOW_IT_WORKS.steps} fixes={HOW_IT_WORKS.fixes} />
      </Section>
      <SectionDivider />

      {/* Front-desk spotlight + three team cards */}
      <Section>
        <SectionHeading badge={EVERY_TEAM.badge} title={EVERY_TEAM.title} description={EVERY_TEAM.description} />
        <DarkPanel className="mt-10 grid grid-cols-1 items-center gap-6 sm:mt-12 sm:gap-8 lg:grid-cols-2 lg:gap-12">
          <div>
            <Eyebrow>{EVERY_TEAM.frontDesk.label}</Eyebrow>
            <h3 className="mt-3 font-heading text-2xl font-semibold md:text-3xl">{EVERY_TEAM.frontDesk.title}</h3>
            <CheckList dark items={EVERY_TEAM.frontDesk.points} className="mt-6" />
          </div>
          <ArrivalsBoard />
        </DarkPanel>
        <ul className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3">
          {EVERY_TEAM.teams.map((team, i) => (
            <li key={team.label} className="flex">
              <Card index={i} className="w-full">
                <Eyebrow>{team.label}</Eyebrow>
                <h3 className="mt-3 font-heading text-xl font-semibold">{team.title}</h3>
                <CheckList items={team.points} className="mt-5" />
              </Card>
            </li>
          ))}
        </ul>
      </Section>
      <SectionDivider />

      {/* Six modules with tick lists */}
      <Section>
        <SplitHeading badge={KEY_FEATURES.badge} title={KEY_FEATURES.title} description={KEY_FEATURES.description} />
        <ul className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {KEY_FEATURES.modules.map((module, i) => (
            <li key={module.title} className="flex">
              <Card index={i % 3} className="w-full p-5 md:p-6">
                <div className="flex items-center gap-3 border-b border-black/5 pb-4">
                  <NumberChip n={i + 1} />
                  <h3 className="font-heading text-lg font-semibold">{module.title}</h3>
                </div>
                <CheckList items={module.points} className="mt-4 gap-3" />
              </Card>
            </li>
          ))}
        </ul>
      </Section>
      <SectionDivider />

      {/* PMS app: three phones + four capability cards */}
      <Section>
        <SectionHeading badge={PMS_APP.badge} title={PMS_APP.title} description={PMS_APP.description} />
        <div className="mt-12 grid grid-cols-1 gap-10 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
          <Reveal index={0}>
            <Phone title={PMS_APP.phones.glance.title} description={PMS_APP.phones.glance.description}>
              <GlanceScreen />
            </Phone>
          </Reveal>
          <Reveal index={1}>
            <Phone title={PMS_APP.phones.billing.title} description={PMS_APP.phones.billing.description}>
              <BillingScreen />
            </Phone>
          </Reveal>
          <Reveal index={2} className="sm:col-span-2 lg:col-span-1">
            <Phone title={PMS_APP.phones.rates.title} description={PMS_APP.phones.rates.description}>
              <RatesScreen />
            </Phone>
          </Reveal>
        </div>
        <ul className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {PMS_APP.cards.map((card, i) => (
            <li key={card.title} className="flex">
              <Card index={i} className="w-full p-5">
                <h3 className="text-sm font-semibold">{card.title}</h3>
                <p className="mt-1 text-xs leading-relaxed text-[#1E0D01]/60 md:text-sm">{card.description}</p>
              </Card>
            </li>
          ))}
        </ul>
      </Section>
      <SectionDivider />

      {/* Chains and tourism corporations */}
      <Section>
        <DarkPanel className="grid grid-cols-1 items-center gap-6 sm:gap-8 lg:grid-cols-2 lg:gap-12">
          <div>
            <Eyebrow>{GROUPS.label}</Eyebrow>
            <h3 className="mt-3 font-heading text-3xl font-semibold md:text-4xl">{GROUPS.title}</h3>
            <CheckList dark items={GROUPS.points} className="mt-6" />
            <Link
              href={GROUPS.cta.href}
              className="group mt-8 inline-flex min-h-10 items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-white transition-shadow duration-300 hover:shadow-[0_10px_28px_rgba(249,115,22,0.4)]"
            >
              {GROUPS.cta.label}
              <LuArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
            </Link>
          </div>
          <GroupDashboard />
        </DarkPanel>
      </Section>
      <SectionDivider />

      {/* Integrations + security strip */}
      <Section>
        <SplitHeading badge={INTEGRATIONS.badge} title={INTEGRATIONS.title} description={INTEGRATIONS.description} />
        <div className="mt-12">
          <ChipCards groups={INTEGRATIONS.groups} cols={4} />
        </div>
        <Card className="mt-4 flex flex-col gap-4 p-5 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-3">
            <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-[#FFF1E6] text-primary">
              <LuLock className="h-4 w-4" />
            </span>
            <div>
              <p className="text-sm font-semibold">{INTEGRATIONS.security.title}</p>
              <p className="text-xs text-[#1E0D01]/60">{INTEGRATIONS.security.description}</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            {INTEGRATIONS.security.badges.map((badge) => (
              <Chip key={badge} className="bg-[#F7F3EF]">
                {badge}
              </Chip>
            ))}
          </div>
        </Card>
      </Section>
    </>
  );
}
