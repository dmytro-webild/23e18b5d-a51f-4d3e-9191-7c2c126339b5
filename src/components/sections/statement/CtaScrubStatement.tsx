import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import BlurReveal from "@/components/kit/BlurReveal";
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

function PixelChevron({ flip }: { flip?: boolean }) {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden className={cn("size-4 shrink-0", flip && "-scale-x-100")}>
      <path
        d="M14.32 2.91a.91.91 0 0 0-.91-.91h-1.83a.91.91 0 0 0-.91.91v1.37a.91.91 0 0 1-.92.92H8.38a.91.91 0 0 0-.92.91v1.37a.91.91 0 0 1-.91.92H5.18a.91.91 0 0 0-.92.91v1.83c0 .5.41.91.92.91h1.83c.5 0 .91.41.91.92v.91c0 .51.41.92.92.92h1.37c.5 0 .91.41.91.91v1.37c0 .51.41.92.92.92h1.83c.5 0 .91-.41.91-.92v-1.82a.91.91 0 0 0-.91-.92h-1.37a.91.91 0 0 1-.92-.91v-1.37a.91.91 0 0 0-.91-.92H8.84a.91.91 0 0 1-.92-.91v-.46c0-.5.41-.91.92-.91h1.37c.5 0 .91-.41.91-.92V6.57c0-.5.41-.91.92-.91h1.37c.5 0 .91-.41.91-.92V2.91Z"
        fill="currentColor"
      />
    </svg>
  );
}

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
  title = "Bring your design to life",
  accentWord = "life",
  tag = "Custom Tufting",
  subline = "Prepared for worldwide shipping with full tracking",
  primaryButton = { text: "Start Custom Order", href: "#customizer" },
  secondaryButton,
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
        <div className="grid grid-cols-1 gap-px overflow-hidden rounded-[var(--radius-card)] border border-line bg-line lg:grid-cols-2">
          {/* Left image scrub panel */}
          <div className="relative flex aspect-square flex-col justify-between bg-card p-[clamp(1.25rem,2.5vw,2.25rem)] lg:aspect-auto lg:h-[clamp(24rem,50vh,34rem)]">
            <div ref={panelRef} className="relative size-full overflow-hidden rounded-[var(--radius-image)] border border-line bg-card/50 flex flex-col items-center justify-center">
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

          {/* Right CTA Content & Link Panel */}
          <div className="flex flex-col justify-between bg-card p-[clamp(1.5rem,3vw,2.75rem)]">
            <div className="relative flex flex-col justify-between gap-[clamp(1.5rem,3vw,3rem)] flex-1">
              {/* Corner badge matching site style */}
              <div aria-hidden="true" className="absolute -top-[clamp(1.5rem,3vw,2.75rem)] -right-[clamp(1.5rem,3vw,2.75rem)] flex size-11 items-center justify-center border-b border-l border-line bg-card">
                <div className="flex size-4 items-center justify-center rounded-full border border-foreground/50">
                  <div className="size-1.5 rounded-full bg-foreground/60" />
                </div>
              </div>

              {/* Tag header */}
              {tag && (
                <BlurReveal className="flex items-center gap-[0.5em] text-[length:var(--text-label)]">
                  <div aria-hidden="true" className="size-[0.45em] shrink-0 bg-foreground" />
                  <p className="min-w-0 text-balance uppercase leading-[1.15] [font-family:var(--font-label)] [overflow-wrap:anywhere]">{tag}</p>
                </BlurReveal>
              )}

              {/* Title statement */}
              <div className="flex flex-col gap-4 my-auto">
                <BlurReveal
                  as="h2"
                  className="text-balance text-[length:var(--text-h2)] lg:text-[length:var(--text-h1)] uppercase leading-[var(--heading-leading)] tracking-[var(--heading-tracking)] [font-family:var(--font-heading)] [font-weight:var(--heading-weight)]"
                >
                  {accentWord && title.includes(accentWord) ? (
                    <>
                      {title.split(accentWord)[0]}
                      <span className="text-accent">{accentWord}</span>
                      {title.split(accentWord)[1]}
                    </>
                  ) : (
                    title
                  )}
                </BlurReveal>

                {subline && (
                  <BlurReveal
                    as="p"
                    delay={0.1}
                    className="text-pretty leading-[1.5] text-muted-foreground [font-family:var(--font-label)] uppercase text-[length:var(--text-small)]"
                  >
                    {subline}
                  </BlurReveal>
                )}
              </div>

              {/* Action buttons */}
              {(primaryButton || secondaryButton) && (
                <BlurReveal delay={0.2} className="mt-[clamp(1.5rem,3vw,2.5rem)] flex flex-col sm:flex-row gap-3">
                  {primaryButton && (
                    <a
                      href={primaryButton.href}
                      aria-label={primaryButton.text}
                      className="btn-primary min-h-[3.25rem] flex-1 justify-between gap-3 uppercase font-[family-name:var(--font-label)] text-[length:var(--text-body)]"
                    >
                      <span className="btn-label">{primaryButton.text}</span>
                      <PixelChevron />
                    </a>
                  )}
                  {secondaryButton && (
                    <a
                      href={secondaryButton.href}
                      aria-label={secondaryButton.text}
                      className="btn-secondary min-h-[3.25rem] flex-1 justify-between gap-3 uppercase font-[family-name:var(--font-label)] text-[length:var(--text-body)]"
                    >
                      <span className="btn-label">{secondaryButton.text}</span>
                      <PixelChevron />
                    </a>
                  )}
                </BlurReveal>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
