import Link from "next/link";
import type { IconType } from "react-icons";
import {
  LuBot,
  LuBoxes,
  LuChevronRight,
  LuCog,
  LuFlame,
  LuLayers,
  LuLayoutPanelLeft,
  LuRocket,
  LuUsers,
  LuZap,
} from "react-icons/lu";

import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

// Product overview cards: plain text, not links
const PRODUCTS: {
  icon: IconType;
  title: string;
  description: string;
}[] = [
  {
    icon: LuLayoutPanelLeft,
    title: "Property Management System",
    description: "Manage hotel operations from one screen.",
  },
  {
    icon: LuLayers,
    title: "Channel Manager",
    description: "Sell on 300+ channels without overbooking.",
  },
  {
    icon: LuCog,
    title: "Booking Engine",
    description: "More direct bookings, zero commission.",
  },
  {
    icon: LuBot,
    title: "Chatbot",
    description: "Turn website visitors into bookers.",
  },
  {
    icon: LuUsers,
    title: "CRM",
    description: "Build stronger guest relationships.",
  },
  {
    icon: LuRocket,
    title: "CRS",
    description: "Manage multiple properties centrally.",
  },
  {
    icon: LuFlame,
    title: "Rate Shopper",
    description: "Make smarter pricing decisions.",
  },
  {
    icon: LuZap,
    title: "Website Builder",
    description: "Build a hotel website designed to convert.",
  },
];

// `cta` adds a centered white pill under the grid (used on inner pages)
export function Platform({ cta }: { cta?: { text: string; href: string } }) {
  return (
    <section className="w-full">
      <div className="container px-6 py-12 md:py-16 lg:py-20">
        <SectionHeading
          badge="One connected platform"
          font="sans"
          icon={<LuBoxes className="h-3.5 w-3.5 text-primary" />}
          title="Everything your hotel needs. Connected."
          description="One platform. A clear win for each role."
        />

        <div className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {PRODUCTS.map(({ icon: Icon, title, description }, i) => (
            <Reveal key={title} index={i % 4}>
              <div className="flex h-full flex-col rounded-2xl border border-black/5 bg-white/50 p-5">
                <span className="flex size-10 items-center justify-center rounded-lg border border-black/5 bg-white text-[#1E0D01]">
                  <Icon className="h-4.5 w-4.5" />
                </span>
                <h3 className="mt-6 font-sans font-medium text-[#1E0D01]">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#1E0D01]/60">
                  {description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        {cta && (
          <Reveal className="mt-10 flex justify-center">
            <Link
              href={cta.href}
              className="group inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-medium text-[#1E0D01] shadow-[0_4px_14px_rgba(30,13,1,0.06)] transition-colors duration-300 hover:text-primary"
            >
              {cta.text}
              <LuChevronRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
            </Link>
          </Reveal>
        )}
      </div>
    </section>
  );
}
