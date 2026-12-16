import Link from "next/link";
import { LuArrowRight } from "react-icons/lu";

import { Reveal } from "@/components/reusable/Reveal";
import { SectionHeading } from "@/components/reusable/SectionHeading";
import { TOOLS } from "./data";

export function FreeTools() {
  return (
    <section id="tools" className="w-full scroll-mt-24">
      <div className="container px-6 py-12 md:py-16 lg:py-20">
        <SectionHeading
          badge="Free tools"
          title="Put real numbers on your hotel"
          description="No sign-up needed. See what OTAs cost you and what you could keep."
        />

        <ul className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {TOOLS.map(({ icon: Icon, tag, title, description, cta }, i) => (
            <Reveal as="li" key={title} index={i}>
              <Link
                href={cta.href}
                className="group flex h-full flex-col rounded-3xl bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_16px_40px_rgba(30,13,1,0.08)]"
              >
                <div className="flex items-start justify-between gap-2">
                  <span className="flex size-10 items-center justify-center rounded-xl bg-[#FFF1E6] text-primary">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="rounded-full bg-[#F7F3EF] px-2.5 py-1 text-[11px] font-medium text-[#1E0D01]/60">
                    {tag}
                  </span>
                </div>
                <h3 className="mt-6 font-heading text-xl font-medium text-[#1E0D01]">{title}</h3>
                {/* flex-1 pushes the CTA row to the bottom so rows line up across cards */}
                <p className="mt-2 flex-1 text-sm leading-relaxed text-[#1E0D01]/60">{description}</p>
                <span className="mt-6 flex items-center justify-between border-t border-black/5 pt-4 text-sm font-semibold text-primary">
                  {cta.label}
                  <span className="flex size-7 items-center justify-center rounded-full bg-primary text-white transition-transform duration-300 group-hover:-rotate-45">
                    <LuArrowRight className="h-3.5 w-3.5" />
                  </span>
                </span>
              </Link>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
