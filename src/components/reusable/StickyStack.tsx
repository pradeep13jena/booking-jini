"use client";

import { Children, useEffect, useRef, useState, type ReactNode, type RefObject } from "react";
import {
  motion,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";

import { cn } from "@/lib/utils";

// Clears the sticky navbar; each later card sits a little lower so earlier edges peek out
const STICKY_TOP = 112;
const STACK_OFFSET = 16;
const SCALE_STEP = 0.04;
// Optional header pins here (just under the navbar); cards then pin below it
const HEADER_TOP = 96;
const HEADER_GAP = 24;
// Header only pins from md up: on phones a pinned heading plus a tall card won't fit the screen
const PIN_HEADER_QUERY = "(min-width: 768px)";

function StackItem({
  index,
  total,
  top,
  progress,
  children,
}: {
  index: number;
  total: number;
  top: number;
  progress: MotionValue<number>;
  children: ReactNode;
}) {
  const reduceMotion = useReducedMotion();
  // Shrinks once the next card starts covering it; earlier cards end up smallest
  const scale = useTransform(progress, [index / total, 1], [1, 1 - (total - 1 - index) * SCALE_STEP]);

  return (
    <li className="sticky" style={{ top: top + index * STACK_OFFSET }}>
      <motion.div style={reduceMotion ? undefined : { scale }} className="origin-top">
        {children}
      </motion.div>
    </li>
  );
}

// Height of the header while it is pinned (0 when it isn't), kept in sync on resize
function usePinnedHeaderHeight(ref: RefObject<HTMLDivElement | null>, enabled: boolean) {
  const [height, setHeight] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!enabled || !el) return;

    const media = window.matchMedia(PIN_HEADER_QUERY);
    const update = () => setHeight(media.matches ? el.offsetHeight : 0);
    const observer = new ResizeObserver(update);

    update();
    observer.observe(el);
    media.addEventListener("change", update);
    return () => {
      observer.disconnect();
      media.removeEventListener("change", update);
    };
  }, [ref, enabled]);

  return height;
}

// Each child becomes a card that pins under the navbar while the next one scrolls over it.
// Children need an opaque background so covered cards don't show through.
// `header` (optional) pins above the cards for as long as the stack is on screen.
export function StickyStack({
  children,
  header,
  className,
}: {
  children: ReactNode;
  header?: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLUListElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const headerHeight = usePinnedHeaderHeight(headerRef, Boolean(header));
  const top = headerHeight ? HEADER_TOP + headerHeight + HEADER_GAP : STICKY_TOP;

  // 0 when the list's top reaches the sticky line, 1 when its bottom leaves the viewport bottom
  const { scrollYProgress } = useScroll({ target: ref, offset: [`start ${top}px`, "end end"] });
  const items = Children.toArray(children);

  // Once the last card reaches its pinned spot, the stack starts scrolling away; the pinned
  // header moves up by the same amount so it leaves with the cards instead of covering them.
  const { scrollY } = useScroll();
  const headerShift = useMotionValue(0);
  const lastPin = top + (items.length - 1) * STACK_OFFSET;

  function updateHeaderShift() {
    const list = ref.current;
    const last = list?.lastElementChild as HTMLElement | null | undefined;
    if (!headerHeight || !list || !last) return headerShift.set(0);
    // Where the last card would be without sticky: it's the list's final item, so its
    // natural top is the list's bottom minus its own height
    const lastNaturalTop = list.getBoundingClientRect().bottom - last.offsetHeight;
    headerShift.set(Math.min(0, lastNaturalTop - lastPin));
  }

  useMotionValueEvent(scrollY, "change", updateHeaderShift);
  // Also on mount and when the header starts/stops pinning (resize across the md breakpoint)
  useEffect(updateHeaderShift);

  return (
    <>
      {header && (
        <motion.div ref={headerRef} className="z-10 md:sticky" style={{ top: HEADER_TOP, y: headerShift }}>
          {header}
        </motion.div>
      )}
      {/* Gap between items is the scroll distance before the next card slides over */}
      <ul ref={ref} className={cn("flex flex-col gap-[25vh]", className)}>
        {items.map((child, i) => (
          <StackItem key={i} index={i} total={items.length} top={top} progress={scrollYProgress}>
            {child}
          </StackItem>
        ))}
      </ul>
    </>
  );
}
