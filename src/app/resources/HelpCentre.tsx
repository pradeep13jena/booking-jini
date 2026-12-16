import Link from "next/link";
import { LuArrowUpRight } from "react-icons/lu";

import { Reveal } from "@/components/reusable/Reveal";
import { SectionHeading } from "@/components/reusable/SectionHeading";
import { HELP_LINKS } from "./data";
import { Newsletter } from "./Newsletter";

export function HelpCentre() {
  return (
    <section id="help" className="w-full scroll-mt-24">
      <div className="container px-6 py-12 md:py-16 lg:py-20">
        <SectionHeading badge="Already a customer?" title="Help when you need it" />

        <ul className="mx-auto mt-10 grid max-w-5xl grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {HELP_LINKS.map(({ icon: Icon, title, description, href }, i) => (
            <Reveal as="li" key={title} index={i}>
              <Link
                href={href}
                className="group flex h-full flex-col rounded-2xl bg-white p-4 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_16px_40px_rgba(30,13,1,0.08)]"
              >
                <div className="flex items-start justify-between">
                  <span className="flex size-9 items-center justify-center rounded-lg bg-[#FFF1E6] text-primary">
                    <Icon className="h-4.5 w-4.5" />
                  </span>
                  <span className="flex size-7 items-center justify-center rounded-full border border-black/10 text-[#1E0D01]/50 transition-colors duration-300 group-hover:border-primary group-hover:bg-primary group-hover:text-white">
                    <LuArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </div>
                <h3 className="mt-6 font-heading text-lg font-medium text-[#1E0D01]">{title}</h3>
                <p className="mt-1 text-xs leading-relaxed text-[#1E0D01]/60">{description}</p>
              </Link>
            </Reveal>
          ))}
        </ul>

        <Reveal className="mx-auto mt-10 max-w-5xl">
          <Newsletter />
        </Reveal>
      </div>
    </section>
  );
}
