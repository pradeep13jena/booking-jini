import Image from "next/image";

import { AnimatedButton } from "@/components/AnimatedButton";
import { Reveal } from "@/components/reusable/Reveal";
import { aboutHero } from "@/lib/image";

export function AboutHero() {
  return (
    <section className="relative w-full overflow-hidden">
      {/* Warm glow sitting behind the headline row */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_40%_at_50%_25%,rgba(255,196,170,0.35),transparent_70%)]"
      />

      <div className="container relative px-5 pt-10 pb-12 sm:px-6 sm:pt-12 sm:pb-16 md:pt-16 md:pb-20">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 md:items-end md:gap-12">
          <Reveal>
            <span className="text-sm font-medium text-primary">About Bookingjini</span>
            <h1 className="mt-3 font-heading text-4xl leading-[1.05] font-medium tracking-tight text-[#1E0D01] sm:text-5xl lg:text-6xl">
              Built so hotels
              <br />
              keep what they
              <br />
              <span className="bg-linear-to-b from-[#FF9A3D] to-primary bg-clip-text text-transparent">earn.</span>
            </h1>
          </Reveal>

          <Reveal index={1}>
            <p className="text-sm leading-relaxed text-[#1E0D01]/70 md:text-base">
              We started Bookingjini in Bhubaneswar with one belief: a hotel should not have to give away a third of its
              room rate to fill a room. Today 9,300+ hotels across India and South Asia use our platform to sell direct,
              run operations and grow profit.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <AnimatedButton
                text="Read our story"
                href="#our-story"
                colorDirection="left"
                className="w-full justify-center font-semibold shadow-[0_10px_28px_rgba(249,115,22,0.3)] sm:w-auto"
              />
              <AnimatedButton text="Book a Demo" href="/contact" className="w-full justify-center font-semibold sm:w-auto" />
            </div>
          </Reveal>
        </div>

        <Reveal
          index={2}
          className="group relative mt-8 aspect-3/2 w-full sm:mt-10 overflow-hidden rounded-2xl md:mt-12 md:aspect-12/5"
        >
          <Image
            src={aboutHero}
            alt="The Bookingjini team at the Bhubaneswar office"
            fill
            priority
            sizes="(min-width: 768px) 1200px, 100vw"
            className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
          />
        </Reveal>
      </div>
    </section>
  );
}
