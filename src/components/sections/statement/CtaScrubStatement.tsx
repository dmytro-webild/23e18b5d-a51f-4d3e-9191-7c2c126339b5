import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { MotionMedia } from "@/components/kit/Media";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Button = { text: string; href: string };
type ScrubImage = { imageSrc: string; imageAlt?: string };

export type CtaScrubStatementProps = {
  title?: string;
  accentWord?: string;
  tag?: string;
  subline?: string;
  primaryButton?: Button;
  secondaryButton?: Button;
  items?: ScrubImage[];
  cardImageSrc?: string;
  cardImageAlt?: string;
  className?: string;
};

const pexels = (id: number) => `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=1200`;
const DEFAULT_ITEMS: ScrubImage[] = [6767787, 12336392, 32897776, 1352278, 1108814].map((id) => ({ imageSrc: pexels(id) }));

function ScrubPhoto({ item, index, count, progress }: { item: ScrubImage; index: number; count: number; progress: MotionValue<number> }) {
  const end = (index + 1) / count;
  const opacity = useTransform(progress, (value) => (index === count - 1 ? 1 : 1 - Math.min(1, Math.max(0, (value - end) / 0.04 + 1))));
  return (
    <MotionMedia
      src={item.imageSrc}
      alt={item.imageAlt ?? ""}
      loading="lazy"
      decoding="async"
      style={{ opacity }}
      className="absolute inset-0 size-full object-cover"
    />
  );
}

export default function CtaScrubStatement({
  title = "Custom Rug Showcase",
  items = DEFAULT_ITEMS,
  className,
}: CtaScrubStatementProps) {
  const reduce = useReducedMotion();
  const panelRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: panelRef, offset: ["start end", "end start"] });
  const scale = useTransform(scrollYProgress, [0, 1], [1.06, 1]);
  const validItems = (items || []).filter((item) => Boolean(item.imageSrc && item.imageSrc.trim() !== ""));

  return (
    <section data-scene aria-label={title} className={cn("relative py-[var(--section-space)] text-foreground", className)}>
      <div className="mx-auto w-[var(--container)]">
        <div className="overflow-hidden rounded-[var(--radius-card)] border border-line bg-card p-[clamp(1.25rem,2.5vw,2.25rem)]">
          {/* Image scrub showcase panel */}
          <div ref={panelRef} className="relative h-[clamp(20rem,45vh,32rem)] w-full overflow-hidden rounded-[var(--radius-image)] border border-line bg-card/50 flex flex-col items-center justify-center">
            {validItems.length > 0 ? (
              <motion.div style={reduce ? undefined : { scale }} className="absolute inset-0 will-change-transform">
                {reduce
                  ? validItems.slice(-1).map((item, index) => <ScrubPhoto key={index} item={item} index={0} count={1} progress={scrollYProgress} />)
                  : validItems.map((item, index) => ({ item, index })).reverse().map(({ item, index }) => (
                      <ScrubPhoto key={index} item={item} index={index} count={validItems.length} progress={scrollYProgress} />
                    ))}
              </motion.div>
            ) : (
              <div className="flex flex-col items-center justify-center gap-3 p-6 text-center select-none">
                <div className="flex size-12 items-center justify-center rounded-full border border-line bg-card">
                  <div className="flex size-4 items-center justify-center rounded-full border border-foreground/40">
                    <div className="size-1.5 rounded-full bg-foreground/60" />
                  </div>
                </div>
                <div className="space-y-1">
                  <p className="text-[length:var(--text-label)] uppercase leading-[1.2] text-muted-foreground [font-family:var(--font-label)]">Custom Rug Showcase</p>
                  <p className="text-[length:var(--text-small)] text-muted-foreground/60 [font-family:var(--font-label)]">Interactive image scrub on scroll</p>
                </div>
              </div>
            )}
            <div aria-hidden="true" className="pointer-events-none absolute left-2.5 top-2.5 size-2.5 border-l border-t border-foreground/40 z-10" />
            <div aria-hidden="true" className="pointer-events-none absolute right-2.5 top-2.5 size-2.5 border-r border-t border-foreground/40 z-10" />
            <div aria-hidden="true" className="pointer-events-none absolute bottom-2.5 left-2.5 size-2.5 border-b border-l border-foreground/40 z-10" />
            <div aria-hidden="true" className="pointer-events-none absolute bottom-2.5 right-2.5 size-2.5 border-b border-r border-foreground/40 z-10" />
          </div>
        </div>
      </div>
    </section>
  );
}
