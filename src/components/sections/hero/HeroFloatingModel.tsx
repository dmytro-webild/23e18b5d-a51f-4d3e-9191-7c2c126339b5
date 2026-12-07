import { Component, lazy, Suspense, useEffect, useRef, useState, type ReactNode } from "react";
import { animate, motion, useMotionValue, useReducedMotion, useScroll } from "motion/react";
import { useProgress } from "@react-three/drei";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { useKitMotion } from "@/components/kit/kitMotion";
import Media from "@/components/kit/Media";

const FloatingModelScene = lazy(() => import("@/components/kit/FloatingModelScene"));

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

const SINE_OUT = [0.39, 0.575, 0.565, 1] as const;

type Stat = { value: string; caption?: string };
type Tag = { label: string; caption?: string };

type HeroFloatingModelProps = ({ modelSrc?: string; model?: never } | { model: ReactNode; modelSrc?: never }) & {
  title?: string[];
  subtitle?: string;
  tags?: Tag[];
  marker?: string;
  strip?: Stat[];
  productLabel?: string;
  productName?: string;
  productSpec?: string;
  stats?: Stat[];
  detailsLabel?: string;
  details?: string;
  descriptionLabel?: string;
  description?: string;
  button?: { text: string };
  introDelay?: number;
  modelScale?: number;
  ariaLabel?: string;
  className?: string;
  imageSrc?: string;
};

class SceneBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    return this.state.failed ? null : this.props.children;
  }
}

type CharsProps = { text: string; play: boolean; reduce: boolean; delay: number; ease: [number, number, number, number]; duration: number; inView?: boolean };

const Chars = ({ text, play, reduce, delay, ease, duration, inView }: CharsProps) => {
  const words = text.split(" ");
  return (
    <>
    <div className="sr-only">{text}</div>
    <div aria-hidden="true" className="contents">
    {words.map((word, w) => (
    <div key={w} className={cn("inline-block max-w-full [overflow-wrap:anywhere]", w > 0 && "ml-[0.2em] sm:ml-[0.25em]")}>
      {Array.from(word).map((char, c) => {
        const i = Array.from(words.slice(0, w).join("")).length + c;
        const to = { opacity: 1, y: "0%" };
        return (
          <motion.div
            key={i}
            className="inline-block"
            initial={reduce ? false : { opacity: 0, y: "50%" }}
            animate={inView ? undefined : play ? to : undefined}
            whileInView={inView ? to : undefined}
            viewport={{ once: true, margin: "0px 0px -5% 0px" }}
            transition={{ duration, ease, delay: delay + i * 0.035 }}
          >
            {char}
          </motion.div>
        );
      })}
    </div>
    ))}
    </div>
    </>
  );
};

const HeroFloatingModel = ({
  modelSrc = "https://storage.googleapis.com/webild/default/models/can/model.f6f3982ffc0d.glb",
  model,
  title = ["Naturally", "Sparkling"],
  subtitle = "Spring water. Real fruit. Nothing else.",
  tags = [
    { label: "Spring sourced", caption: "Veluwe, 120 m deep" },
    { label: "Real fruit", caption: "Pressed, never syrup" },
  ],
  marker = "51.92 N / 4.47 E",
  strip = [],
  productLabel = "Sparkling mineral water",
  productName = "Yuzu Lime",
  productSpec = "330 ml with zero sugar",
  stats = [
    { value: "330 ml", caption: "Per can" },
    { value: "0 g", caption: "Sugar" },
    { value: "4", caption: "Ingredients" },
    { value: "0 kcal", caption: "Energy" },
  ],
  detailsLabel = "Ingredients",
  details = "Sparkling mineral water, yuzu juice, lime juice, natural flavour",
  descriptionLabel = "About the can",
  description = "Our yuzu lime is spring water from the Veluwe, sparkled hard and finished with real citrus. No sugar, no sweeteners, nothing you cannot pronounce. Canned in Rotterdam and cold in a minute.",
  button = { text: "Spin the can" },
  introDelay = 1,
  modelScale,
  ariaLabel,
  className,
  imageSrc,
}: HeroFloatingModelProps) => {
  const rootRef = useRef<HTMLElement>(null);
  const reduce = !!useReducedMotion();
  const kit = useKitMotion();
  const { active, progress: loadProgress } = useProgress();
  const [intro, setIntro] = useState(false);
  const [delayDone, setDelayDone] = useState(false);
  const [timedOut, setTimedOut] = useState(false);
  const [visible, setVisible] = useState(true);
  const spin = useMotionValue(0);
  const { scrollYProgress } = useScroll({ target: rootRef, offset: ["start start", "end end"] });

  const loaded = (!active && loadProgress === 100) || (model !== undefined && !active);
  const play = reduce || ((intro || delayDone) && (loaded || timedOut));
  const [lineOne = "", lineTwo = ""] = title;
  const sideTags = tags.slice(0, 2);

  useEffect(() => {
    const onIntro = () => setIntro(true);
    window.addEventListener("kit:intro", onIntro);
    const delay = window.setTimeout(() => setDelayDone(true), introDelay * 1000);
    const cap = window.setTimeout(() => setTimedOut(true), 4000);
    return () => {
      window.removeEventListener("kit:intro", onIntro);
      window.clearTimeout(delay);
      window.clearTimeout(cap);
    };
  }, [introDelay]);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    observer.observe(root);
    return () => observer.disconnect();
  }, []);

  const onSpin = () => {
    animate(spin, spin.get() + Math.PI * 2, { duration: 1, ease: kit.ease });
  };

  const rise = (delay: number) => ({
    initial: reduce ? false : { opacity: 0, y: "2.5vh" },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "0px 0px -5% 0px" },
    transition: { duration: kit.slow, ease: kit.ease, delay },
  });

  const lift = (delay: number) => ({
    initial: reduce ? false : { opacity: 0, y: "25%" },
    animate: play ? { opacity: 1, y: "0%" } : undefined,
    transition: { duration: kit.base, ease: SINE_OUT, delay },
  });

  return (
    <section ref={rootRef} aria-label={ariaLabel ?? title.join(" ")} data-scene className={cn("relative isolate h-[200svh] w-full overflow-x-clip bg-transparent text-foreground", className)}>
      <div aria-hidden="true" className="pointer-events-none sticky top-0 z-[2] h-svh w-full">
        <SceneBoundary>
          <Suspense fallback={null}>
            <FloatingModelScene {...(model ? { model } : { src: modelSrc })} progress={scrollYProgress} spin={spin} started={play} active={visible} reduce={reduce} scale={modelScale} />
          </Suspense>
        </SceneBoundary>
      </div>

      <div className="absolute inset-0">
        <div className="relative flex h-svh w-full flex-col items-center justify-center">
          <div className="pointer-events-none absolute inset-x-0 bottom-[12svh] top-[6rem] sm:top-[6.5rem] lg:top-[calc(2svh+7.25rem)] mx-auto flex w-[var(--container)] flex-col lg:bottom-[2.5svh]">
            <div className={cn("pointer-events-none relative min-h-0 flex-1 border border-line", strip.length > 0 ? "rounded-t-[var(--radius-card)] border-b-0" : "rounded-[var(--radius-card)]")}>
              <motion.div
                aria-hidden="true"
                initial={reduce ? false : { opacity: 0 }}
                animate={play ? { opacity: 1 } : undefined}
                transition={{ duration: kit.slow, ease: SINE_OUT }}
                className="pointer-events-none absolute inset-0"
              >
                <div className="absolute inset-x-0 top-[22%] h-px bg-line" />
                <div className="absolute inset-x-0 bottom-[22%] h-px bg-line" />
              </motion.div>

              {sideTags.map((tag, i) => (
                <motion.div
                  key={i}
                  {...lift(0.3 + i * 0.1)}
                  className={cn("pointer-events-auto absolute left-0 flex h-[22%] w-[calc((100%-1px)/2)] flex-col justify-between gap-[0.5rem] overflow-hidden bg-card px-[1.25rem] sm:px-[1.5rem] py-[clamp(0.5rem,1.5svh,1.5rem)] lg:w-[calc((100%-3px)/4)]", i === 0 ? "top-0" : "bottom-0 flex")}
                >
                  <div aria-hidden="true" className="absolute left-2.5 top-2.5 size-2.5 border-l border-t border-foreground/40" />
                  <div aria-hidden="true" className="absolute right-2.5 top-2.5 size-2.5 border-r border-t border-foreground/40" />
                  <div aria-hidden="true" className="absolute bottom-2.5 left-2.5 size-2.5 border-b border-l border-foreground/40" />
                  <div aria-hidden="true" className="absolute bottom-2.5 right-2.5 size-2.5 border-b border-r border-foreground/40" />
                  <div className="flex items-start justify-between gap-[0.75rem] font-mono text-[length:var(--text-label)]">
                    <div className="flex min-w-0 items-start gap-[0.5em]">
                      <div aria-hidden="true" className="mt-[0.325em] size-[0.45em] shrink-0 bg-foreground" />
                      <p className="min-w-0 text-balance uppercase leading-[1.1] [overflow-wrap:anywhere]">{tag.label}</p>
                    </div>
                    <p aria-hidden="true" className="hidden shrink-0 text-[length:var(--text-small)] leading-[1.2] text-muted-foreground sm:block lg:block">{String(i + 1).padStart(2, "0")}</p>
                  </div>
                  {tag.caption && <p className="text-balance font-mono text-[length:var(--text-small)] uppercase leading-[1.2] text-muted-foreground">{tag.caption}</p>}
                </motion.div>
              ))}

              <motion.div {...lift(0.4)} className="pointer-events-auto absolute right-0 top-0 flex h-[22%] w-[calc((100%-1px)/2)] flex-col items-end justify-between gap-[0.5rem] p-[clamp(0.75rem,1.25vw,1.25rem)] lg:w-[calc((100%-3px)/4)]">
                <div aria-hidden="true" className="flex size-11 shrink-0 items-center justify-center border border-line">
                  <div className="flex size-4 items-center justify-center rounded-full border border-foreground/40">
                    <div className="size-1 rounded-full bg-foreground" />
                  </div>
                </div>
                {marker && <p className="whitespace-nowrap font-mono text-[length:var(--text-small)] uppercase leading-[1.2] text-muted-foreground">{marker}</p>}
              </motion.div>

              <motion.div
                aria-hidden="true"
                {...lift(0.5)}
                className="absolute bottom-0 right-0 h-[22%] w-[calc((100%-1px)/2)] bg-[radial-gradient(color-mix(in_srgb,var(--foreground)_22%,transparent)_1px,transparent_1.5px)] bg-[length:10px_10px] lg:w-[calc((100%-3px)/4)]"
              />
            </div>

            {strip.length > 0 && (
              <div className="pointer-events-auto relative z-[3] grid grid-cols-2 gap-px overflow-hidden rounded-b-[var(--radius-card)] border border-line bg-line lg:grid-cols-4">
                {strip.slice(0, 4).map((item, i) => (
                  <div key={i} className={cn("min-w-0 flex-col justify-center gap-[0.375rem] bg-card px-[clamp(0.625rem,1.25vw,1.25rem)] py-[clamp(0.75rem,1.5svh,1rem)]", i >= 2 ? "hidden lg:flex" : "flex")}>
                    <motion.div
                      initial={reduce ? false : { opacity: 0, y: "1.25vh" }}
                      animate={play ? { opacity: 1, y: 0 } : undefined}
                      transition={{ duration: kit.slow, ease: SINE_OUT, delay: 0.2 + Math.min(i, 4) * 0.1 }}
                      className="flex min-w-0 flex-col gap-[0.375rem]"
                    >
                      <div className="flex min-w-0 items-center gap-[0.5em] font-mono text-[length:var(--text-label)]">
                        <div aria-hidden="true" className="size-[0.45em] shrink-0 bg-foreground" />
                        <p className="min-w-0 truncate whitespace-nowrap uppercase leading-none pb-[0.2em] -mb-[0.2em]">{item.value}</p>
                      </div>
                      {item.caption && <p className="min-w-0 text-balance font-mono text-[length:var(--text-small)] uppercase leading-[1.2] text-muted-foreground">{item.caption}</p>}
                    </motion.div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="mt-[-6svh] flex w-[var(--container)] flex-col items-center gap-[2svh] text-center lg:mt-0">
            <h1 className="text-balance text-[length:var(--text-display)] leading-[0.9] [overflow-wrap:anywhere]">
              <div className="relative z-[3] block lg:static lg:z-auto">
                <Chars text={lineOne} play={play} reduce={reduce} delay={0.2} ease={kit.ease} duration={kit.slow} />
              </div>
              <div className="relative z-[3] block">
                <Chars text={lineTwo} play={play} reduce={reduce} delay={0.2 + Array.from(lineOne.replace(/ /g, "")).length * 0.035} ease={kit.ease} duration={kit.slow} />
              </div>
            </h1>
            <svg aria-hidden="true" viewBox="0 0 800 1" className="relative z-[3] h-auto w-full overflow-visible lg:w-1/2">
              <line x1="0" y1="0.5" x2="800" y2="0.5" stroke="currentColor" strokeWidth="1" strokeDasharray="20 5" className="[animation:kit-dash-run_5s_linear_infinite] motion-reduce:[animation:none]" />
            </svg>
            {subtitle && (
              <motion.p
                initial={reduce ? false : { opacity: 0, y: "2.5vh" }}
                animate={play ? { opacity: 1, y: 0 } : undefined}
                transition={{ duration: kit.base, ease: SINE_OUT, delay: 0.5 }}
                className="relative z-[3] text-balance font-mono text-[length:var(--text-label)] uppercase leading-[1.1]"
              >
                {subtitle}
              </motion.p>
            )}
          </div>
        </div>

        <div className="relative h-svh w-full">
          <div className="absolute inset-x-0 bottom-[12svh] top-[5.25rem] mx-auto grid w-[var(--container)] grid-cols-2 grid-rows-[auto_1fr_auto_auto] gap-x-px overflow-hidden rounded-[var(--radius-card)] border border-line lg:bottom-[2.5svh] lg:top-[calc(2.5svh+4.5rem)] lg:grid-cols-4 lg:grid-rows-[22%_1fr_22%]">
            <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-[22%] hidden h-px bg-line lg:block" />
            <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-[22%] hidden h-px bg-line lg:block" />

            <div className="relative col-span-2 flex flex-col items-center gap-[0.5rem] border-b border-line bg-card px-[1.25rem] py-[clamp(1rem,2.5svh,1.5rem)] text-center lg:hidden">
              <div aria-hidden="true" className="absolute left-2.5 top-2.5 size-2.5 border-l border-t border-foreground/40" />
              <div aria-hidden="true" className="absolute right-2.5 top-2.5 size-2.5 border-r border-t border-foreground/40" />
              {productLabel && (
                <div className="flex items-start gap-[0.5em] font-mono text-[length:var(--text-small)]">
                  <div aria-hidden="true" className="mt-[0.325em] size-[0.45em] shrink-0 bg-foreground" />
                  <p className="text-balance uppercase leading-[1.1]">{productLabel}</p>
                </div>
              )}
              <h2 className="text-balance text-[length:var(--text-h2)] leading-[0.9] [overflow-wrap:anywhere]">{productName}</h2>
              {productSpec && <p className="text-balance font-mono text-[length:var(--text-small)] uppercase leading-[1.2] text-muted-foreground">{productSpec}</p>}
            </div>
            {stats.slice(0, 2).map((item, i) => (
              <div key={i} className="row-start-3 flex min-w-0 flex-col gap-[0.375rem] border-t border-line bg-card px-[0.875rem] py-[0.75rem] lg:hidden">
                <div className="flex min-w-0 items-center gap-[0.5em] font-mono text-[length:var(--text-small)]">
                  <div aria-hidden="true" className="size-[0.45em] shrink-0 bg-foreground" />
                  <p className="min-w-0 truncate uppercase leading-none pb-[0.2em] -mb-[0.2em]">{item.value}</p>
                </div>
                {item.caption && <p className="truncate font-mono text-[length:var(--text-small)] uppercase leading-[1.2] text-muted-foreground">{item.caption}</p>}
              </div>
            ))}
            {button?.text && (
              <div className="col-span-2 row-start-4 border-t border-line bg-card p-[0.75rem] lg:hidden">
                <button type="button" onClick={onSpin} className="btn-primary w-full justify-center">
                  <p className="btn-label">{button.text}</p>
                </button>
              </div>
            )}

            <div className="relative hidden flex-col justify-between gap-[0.5rem] bg-card px-[1.5rem] py-[clamp(0.75rem,2svh,1.5rem)] lg:col-start-1 lg:row-start-1 lg:flex">
              <div aria-hidden="true" className="absolute left-2.5 top-2.5 size-2.5 border-l border-t border-foreground/40" />
              <div aria-hidden="true" className="absolute right-2.5 top-2.5 size-2.5 border-r border-t border-foreground/40" />
              <div aria-hidden="true" className="absolute bottom-2.5 left-2.5 size-2.5 border-b border-l border-foreground/40" />
              <div aria-hidden="true" className="absolute bottom-2.5 right-2.5 size-2.5 border-b border-r border-foreground/40" />
              <motion.div {...rise(0)} className="flex items-start justify-between gap-[0.75rem] font-mono text-[length:var(--text-label)]">
                <div className="flex min-w-0 items-start gap-[0.5em]">
                  <div aria-hidden="true" className="mt-[0.325em] size-[0.45em] shrink-0 bg-foreground" />
                  <p className="min-w-0 text-balance uppercase leading-[1.1] [overflow-wrap:anywhere]">{productLabel}</p>
                </div>
                <p aria-hidden="true" className="shrink-0 text-[length:var(--text-small)] leading-[1.2] text-muted-foreground">03</p>
              </motion.div>
              {productSpec && <motion.p {...rise(0.1)} className="text-balance font-mono text-[length:var(--text-small)] uppercase leading-[1.2] text-muted-foreground">{productSpec}</motion.p>}
            </div>

            <div className="hidden min-h-0 flex-col justify-between lg:col-start-1 lg:row-start-2 lg:flex">
              <h2 className="text-balance px-[1.5rem] pt-[clamp(1rem,3svh,2rem)] text-[length:var(--text-h2)] leading-[0.9] [overflow-wrap:anywhere]">
                <Chars text={productName} play={false} inView reduce={reduce} delay={0} ease={kit.ease} duration={kit.slow} />
              </h2>
              {stats.length > 0 && (
                <motion.div {...rise(0.2)} className="grid grid-cols-2 gap-px border-t border-line bg-line">
                  {stats.slice(0, 4).map((item, i) => (
                    <div key={i} className="flex min-w-0 flex-col gap-[0.375rem] bg-card px-[clamp(0.75rem,1vw,1rem)] py-[clamp(0.625rem,1.25svh,0.875rem)] [&:last-child:nth-child(odd)]:col-span-2">
                      <p className="truncate whitespace-nowrap font-mono text-[length:var(--text-label)] uppercase leading-none pb-[0.2em] -mb-[0.2em]">{item.value}</p>
                      {item.caption && <p className="truncate font-mono text-[length:var(--text-small)] uppercase leading-[1.2] text-muted-foreground">{item.caption}</p>}
                    </div>
                  ))}
                </motion.div>
              )}
            </div>

            <div className="relative hidden flex-col justify-between gap-[0.5rem] bg-card px-[1.5rem] py-[clamp(0.75rem,2svh,1.5rem)] lg:col-start-1 lg:row-start-3 lg:flex">
              {detailsLabel && (
                <motion.div {...rise(0)} className="flex items-start gap-[0.5em] font-mono text-[length:var(--text-label)]">
                  <div aria-hidden="true" className="mt-[0.325em] size-[0.45em] shrink-0 bg-foreground" />
                  <p className="text-balance uppercase leading-[1.1]">{detailsLabel}</p>
                </motion.div>
              )}
              {details && <motion.p {...rise(0.1)} className="text-balance text-[length:var(--text-small)] leading-[1.35]">{details}</motion.p>}
            </div>

            {/* Central Image Container Placeholder (Rug Close-Up Photo Slot) */}
            <div className="relative col-span-2 row-span-2 hidden items-center justify-center p-6 lg:col-start-2 lg:col-span-2 lg:row-start-1 lg:row-span-3 lg:flex pointer-events-auto">
              <div className="relative size-full max-w-lg aspect-[4/3] rounded-[var(--radius-card)] border border-line bg-card/20 backdrop-blur-sm overflow-hidden flex items-center justify-center">
                <div aria-hidden="true" className="absolute left-2.5 top-2.5 size-3 border-l border-t border-foreground/40 z-10" />
                <div aria-hidden="true" className="absolute right-2.5 top-2.5 size-3 border-r border-t border-foreground/40 z-10" />
                <div aria-hidden="true" className="absolute bottom-2.5 left-2.5 size-3 border-b border-l border-foreground/40 z-10" />
                <div aria-hidden="true" className="absolute bottom-2.5 right-2.5 size-3 border-b border-r border-foreground/40 z-10" />
                {imageSrc ? (
                  <Media src={imageSrc} alt="Rug Preview" className="size-full object-cover" />
                ) : (
                  <div className="flex flex-col items-center justify-center text-center p-4">
                    <Media src="" alt="Rug Preview" className="hidden" />
                  </div>
                )}
              </div>
            </div>

            <div aria-hidden="true" className="hidden bg-[radial-gradient(color-mix(in_srgb,var(--foreground)_22%,transparent)_1px,transparent_1.5px)] bg-[length:10px_10px] lg:col-start-3 lg:row-start-3 lg:block" />

            <div className="relative hidden flex-col justify-between gap-[0.5rem] bg-card px-[1.5rem] py-[clamp(0.75rem,2svh,1.5rem)] lg:col-start-4 lg:row-start-1 lg:flex">
              <div aria-hidden="true" className="absolute left-2.5 top-2.5 size-2.5 border-l border-t border-foreground/40" />
              <div aria-hidden="true" className="absolute right-2.5 top-2.5 size-2.5 border-r border-t border-foreground/40" />
              <div aria-hidden="true" className="absolute bottom-2.5 left-2.5 size-2.5 border-b border-l border-foreground/40" />
              <div aria-hidden="true" className="absolute bottom-2.5 right-2.5 size-2.5 border-b border-r border-foreground/40" />
              <motion.div {...rise(0)} className="flex items-start justify-between gap-[0.75rem] font-mono text-[length:var(--text-label)]">
                <div className="flex min-w-0 items-start gap-[0.5em]">
                  <div aria-hidden="true" className="mt-[0.325em] size-[0.45em] shrink-0 bg-foreground" />
                  <p className="min-w-0 text-balance uppercase leading-[1.1] [overflow-wrap:anywhere]">{descriptionLabel}</p>
                </div>
                <p className="shrink-0 text-[length:var(--text-small)] leading-[1.2] text-muted-foreground">04</p>
              </motion.div>
              {marker && <motion.p {...rise(0.1)} className="whitespace-nowrap font-mono text-[length:var(--text-small)] uppercase leading-[1.2] text-muted-foreground">{marker}</motion.p>}
            </div>

            {description && (
              <div className="hidden min-h-0 px-[1.5rem] pt-[clamp(1rem,3svh,2rem)] lg:col-start-4 lg:row-start-2 lg:block">
                <motion.p {...rise(0.1)} className="text-pretty text-[length:var(--text-body)] leading-[1.4]">{description}</motion.p>
              </div>
            )}

            {button?.text && (
              <div className="hidden flex-col justify-end bg-card p-[clamp(0.75rem,1.25vw,1.25rem)] lg:col-start-4 lg:row-start-3 lg:flex">
                <motion.div {...rise(0.2)}>
                  <button type="button" onClick={onSpin} className="btn-primary w-full justify-center">
                    <p className="btn-label">{button.text}</p>
                  </button>
                </motion.div>
              </div>
            )}
          </div>
        </div>
      </div>

      <style>{"@keyframes kit-dash-run{from{stroke-dashoffset:100}to{stroke-dashoffset:0}}"}</style>
    </section>
  );
};

export default HeroFloatingModel;
