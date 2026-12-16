import { Reveal } from "./Reveal";

// A block is a paragraph, or a bulleted list when the source text is a list
export type LegalBlock = string | { list: string[] };
export type LegalSection = { heading?: string; blocks: LegalBlock[] };

// Plain-text layout shared by the legal pages (privacy, terms, refund, cancellation)
export function LegalPage({
  title,
  updated,
  sections,
}: {
  title: string;
  updated: string;
  sections: LegalSection[];
}) {
  return (
    <main className="w-full">
      <section className="container px-6 pt-12 pb-16 md:pt-16 md:pb-20 lg:pt-20 lg:pb-24">
        <Reveal className="max-w-3xl">
          <span className="inline-flex rounded-full border border-black/10 bg-white/60 px-3 py-1 text-xs font-medium text-[#1E0D01]">
            Legal
          </span>
          <h1 className="mt-4 font-heading text-4xl leading-[1.1] font-medium tracking-tight text-[#1E0D01] sm:text-5xl">
            {title}
          </h1>
          <p className="mt-4 text-sm text-[#1E0D01]/60">Last updated – {updated}</p>
        </Reveal>

        {/* break-words: long URLs in the copy must not overflow on phones */}
        <article className="mt-10 max-w-3xl break-words md:mt-12">
          {sections.map((section, i) => (
            <div key={section.heading ?? i} className={i === 0 ? "" : "mt-10"}>
              {section.heading && (
                <h2 className="font-heading text-xl font-medium tracking-tight text-[#1E0D01] md:text-2xl">
                  {section.heading}
                </h2>
              )}
              {section.blocks.map((block, j) =>
                typeof block === "string" ? (
                  <p
                    key={j}
                    className={`${section.heading || j > 0 ? "mt-4" : ""} text-sm leading-relaxed text-[#1E0D01]/75 sm:text-base`}
                  >
                    {block}
                  </p>
                ) : (
                  <ul key={j} className="mt-4 list-disc space-y-2 pl-6 text-[#1E0D01]/75 marker:text-primary">
                    {block.list.map((item) => (
                      <li key={item} className="pl-1 text-sm leading-relaxed sm:text-base">
                        {item}
                      </li>
                    ))}
                  </ul>
                )
              )}
            </div>
          ))}
        </article>
      </section>
    </main>
  );
}
