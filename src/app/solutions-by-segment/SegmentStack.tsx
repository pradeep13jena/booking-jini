import { StickyStack } from "@/components/reusable/StickyStack";
import { SegmentCard, type Segment } from "./SegmentCard";

// Segment cards that pin and stack while scrolling, same as the home RoleStack
// `id` lets other pages link straight to this group (e.g. the footer)
export function SegmentStack({ segments, id }: { segments: Segment[]; id?: string }) {
  return (
    <section id={id} className="w-full scroll-mt-24">
      <div className="container px-6 py-16 md:py-20">
        <StickyStack>
          {segments.map((segment, i) => (
            <SegmentCard key={i} segment={segment} />
          ))}
        </StickyStack>
      </div>
    </section>
  );
}
