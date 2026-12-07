import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import BlurReveal from "@/components/kit/BlurReveal";
import DepthTiltCard from "@/components/library/effects/DepthTiltCard";
import Media, { MotionMedia } from "@/components/kit/Media";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Button = { text: string; href: string };
type ScrubImage = { imageSrc: string; imageAlt?: string };

type CtaScrubStatementProps = {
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
const clean = (word: string) => word.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "");

const ScrubPhoto = ({ item, index, count, progress }: { item: ScrubImage; index: number; count: number; progress: MotionValue<number> }) => {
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
};

const CtaScrubStatement = ({
  title = "Crack it open, taste the fizz",
  accentWord = "taste",
  tag = "Order now",
  subline = "Ships in 24 hours",
  primaryButton = { text: "Order a case", href: "#contact" },
  secondaryButton,
  items = DEFAULT_ITEMS,
  cardImageSrc = pexels(1268855),
  cardImageAlt = "",
  className,
}: CtaScrubStatementProps) => {
  const reduce = useReducedMotion();
  const panelRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: panelRef, offset: ["start end", "end start"] });
  const scale = useTransform(scrollYProgress, [0, 1], [1.06, 1]);
  const accent = clean(accentWord);
  const validItems = (items || []).filter((item) => Boolean(item.imageSrc && item.imageSrc.trim() !== ""));

  return (
    <section data-scene aria-label={title} className={cn("relative py-[var(--section-space)] text-foreground lg:pt-[20vh]", className)}>
      <div className="mx-auto grid w-[var(--container)] grid-cols-1 gap-px overflow-hidden rounded-[var(--radius-card)] border border-line bg-line lg:grid-cols-2">
        <div className="aspect-square bg-card p-[clamp(0.625rem,1vw,1rem)] lg:aspect-auto lg:h-[calc(80svh+var(--gap))]">
          <div ref={panelRef} className="relative size-full overflow-hidden rounded-[var(--radius-image)] bg-secondary/20 flex flex-col items-center justify-center">
            {validItems.length > 0 ? (
              <motion.div style={reduce ? undefined : { scale }} className="absolute inset-0 will-change-transform">
                {reduce
                  ? validItems.slice(-1).map((item, index) => <ScrubPhoto key={index} item={item} index={0} count={1} progress={scrollYProgress} />)
                  : validItems.map((item, index) => ({ item, index })).reverse().map(({ item, index }) => (
                      <ScrubPhoto key={index} item={item} index={index} count={validItems.length} progress={scrollYProgress} />
                    ))}
              </motion.div>
            ) : (
              <div className="flex flex-col items-center justify-center gap-3 p-6 text-center text-muted-foreground/60 select-none">
                <div className="size-14 rounded-full border border-dashed border-foreground/25 flex items-center justify-center bg-card/50">
                  <svg className="size-6 text-muted-foreground/50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
                <div className="space-y-1">
                  <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">Rug Photo Slot</p>
                  <p className="text-xs text-muted-foreground/50">Upload your custom rug image here</p>
                </div>
              </div>
            )}
            <div aria-hidden="true" className="pointer-events-none absolute left-2.5 top-2.5 size-2.5 border-l border-t border-white/80" />
            <div aria-hidden="true" className="pointer-events-none absolute right-2.5 top-2.5 size-2.5 border-r border-t border-white/80" />
            <div aria-hidden="true" className="pointer-events-none absolute bottom-2.5 left-2.5 size-2.5 border-b border-l border-white/80" />
            <div aria-hidden="true" className="pointer-events-none absolute bottom-2.5 right-2.5 size-2.5 border-b border-r border-white/80" />
          </div>
        </div>

        <div className="bg-transparent">
        <BlurReveal
          delay={0.1}
          className="grid grid-cols-2 gap-px bg-line lg:h-[calc(80svh+var(--gap))] lg:grid-rows-[35svh_1fr]"
        >
          <div className="order-2 h-[56vw] bg-card p-[clamp(0.625rem,1vw,1rem)] lg:order-1 lg:h-auto [perspective:2000px]">
            <DepthTiltCard className="size-full">
              <div className="relative size-full overflow-hidden rounded-[var(--radius-image)] bg-secondary/30 flex items-center justify-center p-4">
                <Media src={cardImageSrc} alt={cardImageAlt} loading="lazy" decoding="async" className="size-full object-contain" />
              </div>
            </DepthTiltCard>
          </div>

          <div className="order-3 flex min-w-0 flex-col gap-px lg:order-2">
            <a
              href={primaryButton.href}
              aria-label={primaryButton.text}
              className="group relative flex min-h-0 flex-1 flex-col justify-between gap-[0.75rem] bg-background p-[clamp(0.75rem,1.5vw,1.25rem)]"
            >
              <div className="flex min-w-0 flex-col gap-[0.4em]">
                <div className="flex min-w-0 items-center gap-[0.5em]">
                  <div aria-hidden="true" className="size-[0.45em] shrink-0 bg-foreground text-[length:var(--text-label)]" />
                  <p className="min-w-0 text-[length:var(--text-label)] uppercase leading-[1.15] text-foreground font-[family-name:var(--font-label)] [overflow-wrap:anywhere]">{tag}</p>
                </div>
                {subline && (
                  <p className="text-[length:var(--text-small)] uppercase leading-[1.3] text-muted-foreground font-[family-name:var(--font-label)]">{subline}</p>
                )}
              </div>
              <div className="flex size-[clamp(2.5rem,10vw,3.5rem)] items-center justify-center self-end rounded-full border-2 border-accent bg-accent text-foreground transition-colors duration-500 lg:size-[clamp(3rem,5vw,4.5rem)] lg:group-hover:bg-transparent">
                <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" className="size-[45%]">
                  <path
                    d="M5.68 2.91c0-.5.41-.91.91-.91h1.83c.5 0 .91.41.91.91v1.37c0 .51.41.92.92.92h1.37c.5 0 .91.41.91.91v1.37c0 .51.41.92.92.92h1.37c.5 0 .91.41.91.91v1.83c0 .5-.41.91-.91.91h-1.83a.91.91 0 0 0-.92.92v.91c0 .51-.41.92-.91.92H9.79a.91.91 0 0 0-.91.91v1.37c0 .51-.41.92-.92.92H6.14a.91.91 0 0 1-.92-.92v-1.82c0-.51.41-.92.92-.92h1.37c.5 0 .91-.41.91-.91v-1.37c0-.51.41-.92.92-.92h1.83c.5 0 .91-.41.91-.91v-.46c0-.5-.41-.91-.91-.91H9.79a.91.91 0 0 1-.91-.92V6.57a.91.91 0 0 0-.92-.91H6.59a.91.91 0 0 1-.91-.92V2.91Z"
                    fill="currentColor"
                  />
                </svg>
              </div>
            </a>
            <div aria-hidden="true" className="relative h-[clamp(3rem,7svh,4.5rem)] shrink-0 bg-background bg-[radial-gradient(color-mix(in_srgb,var(--foreground)_22%,transparent)_1px,transparent_1.5px)] bg-[length:10px_10px]">
              <div className="absolute left-0 top-0 flex size-11 items-center justify-center border-b border-r border-line bg-background">
                <div className="flex size-5 items-center justify-center rounded-full border border-foreground/40">
                  <div className="size-1.5 rounded-full bg-foreground/60" />
                </div>
              </div>
            </div>
          </div>

          <div className="relative order-1 col-span-2 flex min-h-[56vw] min-w-0 flex-col items-center justify-center gap-[clamp(1.25rem,2.5vw,2.25rem)] bg-card px-[clamp(1.25rem,2.5vw,2.25rem)] py-[clamp(2rem,4vw,3rem)] text-center lg:order-3 lg:min-h-0">
            <div aria-hidden="true" className="pointer-events-none absolute left-2.5 top-2.5 size-2.5 border-l border-t border-foreground/40" />
            <div aria-hidden="true" className="pointer-events-none absolute right-2.5 top-2.5 size-2.5 border-r border-t border-foreground/40" />
            <div aria-hidden="true" className="pointer-events-none absolute bottom-2.5 left-2.5 size-2.5 border-b border-l border-foreground/40" />
            <div aria-hidden="true" className="pointer-events-none absolute bottom-2.5 right-2.5 size-2.5 border-b border-r border-foreground/40" />
            <BlurReveal as="h2" words={title} wordClassName={(word) => (accent && clean(word) === accent ? "text-accent" : "")} className="text-balance text-center text-[length:var(--text-h2)] lg:text-[length:var(--text-h1)] leading-[var(--heading-leading)] [overflow-wrap:anywhere]" />
            <div className="flex w-full flex-col items-stretch justify-center gap-[var(--gap)] lg:w-auto lg:flex-row lg:items-center">
              <a href={primaryButton.href} className="btn-primary">
                <p className="btn-label">{primaryButton.text}</p>
              </a>
              {secondaryButton && (
                <a href={secondaryButton.href} className="btn-secondary">
                  <p className="btn-label">{secondaryButton.text}</p>
                </a>
              )}
            </div>
          </div>
        </BlurReveal>
        </div>
      </div>
    </section>
  );
};

export default CtaScrubStatement;
