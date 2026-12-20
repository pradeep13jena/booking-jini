// Hand fixes for WordPress posts that don't convert cleanly on their own.
// migrate-wordpress.ts applies these before converting, so a re-run with --replace keeps them.
// Add an entry when a dry run shows a post needs more than a quick edit in Studio.

export type PostFix = {
  title?: string;
  excerpt?: string;
  // Edits the post's HTML (as a DOM) before it is converted to Portable Text
  html?: (document: Document) => void;
};

// Moves an element's children to a new element of another tag (e.g. a styled <div> → <blockquote>)
function retag(document: Document, el: Element, tag: string): Element {
  const replacement = document.createElement(tag);
  replacement.innerHTML = el.innerHTML;
  el.replaceWith(replacement);
  return replacement;
}

export const POST_FIXES: Record<string, PostFix> = {
  // A complete styled HTML page was pasted into WordPress: a banner that repeats the intro,
  // card grids, pull quotes and a series footer, all built from <div>s. WordPress also lost
  // the emoji and ₹ characters (stored as "?").
  "what-is-hotel-revenue-management": {
    // WordPress title had a typo ("Revenew"); this is the article's own heading
    title: "The Economics Behind Every Hotel Booking Decision",
    excerpt:
      "Every night at 12:01 am, unsold rooms become worthless — permanently. Understanding why changes everything about how a hotel should price.",
    html: (document) => {
      const body = document.body;
      // Banner repeats the article intro; series label, title (it's the post title now),
      // rule, emoji icons, "next in series" box and hashtags aren't article content
      body.querySelectorAll(".banner, .art-eye, .art-title, hr.rule, .ec-icon, .next, .hashtags").forEach((el) => el.remove());

      // Intro deck → italic first paragraph
      body.querySelectorAll(".art-deck").forEach((el) => (retag(document, el, "p").innerHTML = `<em>${el.innerHTML}</em>`));

      // Six "fundamentals" cards → a subheading and a paragraph each
      body.querySelectorAll(".econ-grid").forEach((grid) => {
        const blocks = Array.from(grid.querySelectorAll(".ec")).flatMap((card) => {
          const heading = document.createElement("h3");
          heading.textContent = card.querySelector(".ec-name")?.textContent?.trim() ?? "";
          const text = document.createElement("p");
          text.innerHTML = card.querySelector(".ec-desc")?.innerHTML ?? "";
          return [heading, text];
        });
        grid.replaceWith(...blocks);
      });

      // Pull quotes → quotes; warning box → paragraph (it already starts in bold)
      body.querySelectorAll(".pq").forEach((el) => retag(document, el, "blockquote"));
      body.querySelectorAll(".warn").forEach((el) => retag(document, el, "p"));

      // "30%" stat box → one paragraph with the number in bold
      body.querySelectorAll(".stat-hl").forEach((el) => {
        const p = document.createElement("p");
        p.innerHTML = `<strong>${el.querySelector(".sh-n")?.textContent?.trim() ?? ""}</strong> ${el.querySelector(".sh-t")?.innerHTML ?? ""}`;
        el.replaceWith(p);
      });

      // "About Bookingjini" box → heading + paragraph
      body.querySelectorAll(".cta-eye").forEach((el) => retag(document, el, "h2"));
      // Lost ₹ and emoji ("?") are fixed for every post by the converter (wordpress-html.ts)
    },
  },
};
