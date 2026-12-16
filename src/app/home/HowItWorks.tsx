import Image, { type StaticImageData } from "next/image";
import type { IconType } from "react-icons";
import { FaBolt, FaBuilding, FaHouseUser } from "react-icons/fa";

import { Reveal } from "@/components/reusable/Reveal";
import { SectionHeading } from "@/components/reusable/SectionHeading";
import { groupIcon } from "@/lib/image";

// Each step shows either a react-icon or a static image (for custom artwork)
type Step = { title: string; description: string; bg: string } & (
  | { icon: IconType; image?: never }
  | { image: StaticImageData; icon?: never }
);

// Card tint fades from warm peach to near-neutral across the three steps
const STEPS: Step[] = [
  {
    icon: FaHouseUser,
    title: "Free revenue check",
    description:
      "We show you exactly how much you lose to OTA commission today.",
    bg: "bg-[#FFE9DA]",
  },
  {
    icon: FaBuilding,
    title: "We set everything up",
    description:
      "Our team moves your rates, rooms and channels, and trains your staff.",
    bg: "bg-[#FFF0E5]",
  },
  {
    image: groupIcon,
    title: "Watch direct bookings grow",
    description:
      "Track revenue and savings from one dashboard, every day.",
    bg: "bg-[#FBF3EE]",
  },
];

export function HowItWorks() {
  return (
    <section className="w-full">
      <div className="container px-6 py-12 md:py-16 lg:py-20">
        <SectionHeading
          badge="How it works"
          font="sans"
          icon={<FaBolt className="h-3.5 w-3.5 text-primary" />}
          title="Live in 1 days. We do the heavy lifting."
        />

        {/* Card height is fixed only once cards sit side by side */}
        <ol className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-3">
          {STEPS.map(({ icon: Icon, image, title, description, bg }, i) => (
            <Reveal
              as="li"
              key={title}
              index={i}
              className={`flex min-h-72 flex-col rounded-3xl p-5 md:h-95.75 ${bg}`}
            >
              <span className="flex size-8 items-center justify-center rounded-full border border-primary/20 bg-white text-xs font-medium text-primary">
                {String(i + 1).padStart(2, "0")}
              </span>

              <span className="mx-auto my-8 flex size-14 md:my-10 items-center justify-center rounded-xl bg-white shadow-[0_4px_16px_rgba(249,117,24,0.12)]">
                {image ? (
                  <Image src={image} alt="" aria-hidden className="size-7 object-contain" />
                ) : (
                  Icon && <Icon className="h-20.75 w-7 text-primary" />
                )}
              </span>

              <h3 className="mt-auto font-sans text-lg font-medium text-[#1E0D01]">
                {title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#1E0D01]/60">
                {description}
              </p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
