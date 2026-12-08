import { useRef } from "react";
import { useReducedMotion, useScroll, useTransform } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import BlurReveal from "@/components/kit/BlurReveal";
import Media, { MotionMedia } from "@/components/kit/Media";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));


type Service = { title: string; description?: string; imageSrc?: string; imageAlt?: string; href?: string };

type ServicesTiltBentoProps = {
  label?: string;
  sublabel?: string;
  title?: string;
  counterLabel?: string;
  items?: Service[];
  imageSrc?: string;
  imageAlt?: string;
  ariaLabel?: string;
  className?: string;
};

const DEFAULT_ITEMS: Service[] = [
  { title: "Retail supply", description: "Weekly deliveries of cans and trays to shops, delis and stores.", href: "#contact" },
  { title: "Bars and venues", description: "Cans and fridge space set up for a busy service.", href: "#contact" },
  { title: "Office restock", description: "A mixed case on a schedule that suits your team.", href: "#contact" },
  { title: "Private label", description: "Your own flavour and can design, made in our plant.", href: "#contact" },
];

const fillers = (slots: number, cols: number, tall: boolean) => {
  const round = (cols - (slots % cols)) % cols;
  return tall ? Math.max(round, 2 * cols - slots) : round;
};

const ServicesTiltBento = ({
  label = "What we do",
  sublabel = "From one case to a full fridge",
  title = "Cold cans for every counter",
  counterLabel = "All services",
  items = DEFAULT_ITEMS,
  imageSrc = "https://img.b2bpic.net/free-photo/set-decorative-pillows-scandinavian-minimalist-style_169016-11174.jpg",
  imageAlt = "A set of decorative pillows in a Scandinavian minimalist style.",
  ariaLabel,
  className,
}: ServicesTiltBentoProps) => {
  const photoRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: photoRef, offset: ["start end", "end start"] });
  const drift = useTransform(scrollYProgress, [0, 1], reduce ? ["0%", "0%"] : ["-7%", "7%"]);
  const tall = Boolean(imageSrc);
  const slots = items.length + (tall ? 2 : 0);
  const f2 = fillers(slots, 2, tall);
  const f4 = fillers(slots, 4, tall);
  const fillCount = Math.max(f2, f4);

  return (
    <section aria-label={ariaLabel ?? title ?? label ?? "Services"} className={cn("relative py-[var(--section-space)] text-foreground", className)}>
      <div className="mx-auto w-[var(--container)]">
        <div className="mb-[clamp(1.5rem,3vw,3rem)] grid grid-cols-1 gap-px overflow-hidden rounded-[var(--radius-card)] border border-line bg-line lg:grid-cols-4">
          {label && (
            <BlurReveal as="div"
              className="flex min-w-0 flex-col gap-[clamp(0.375rem,0.6vw,0.5rem)] bg-background p-[clamp(1.25rem,2.5vw,2.25rem)] lg:order-2"
            >
              <div className="flex items-center gap-[0.6em] text-[length:var(--text-label)]">
                <div aria-hidden="true" className="size-[0.45em] shrink-0 bg-foreground" />
                <p className="text-balance uppercase leading-[1.2] [font-family:var(--font-label)]">{label}</p>
              </div>
              {sublabel && (
                <p className="text-balance pl-[calc(0.45em+0.6em)] text-[length:var(--text-small)] leading-[1.4] text-muted-foreground [font-family:var(--font-label)]">{sublabel}</p>
              )}
            </BlurReveal>
          )}
          <div className={cn("flex min-w-0 items-center @container justify-center bg-card p-[clamp(1.5rem,3vw,2.75rem)] lg:order-1", label ? "lg:col-span-2" : "lg:col-span-3")}>
            <BlurReveal as="h2" words={title} className="flex max-w-[16ch] flex-wrap justify-center text-balance text-center text-[length:min(var(--text-h1),11cqi)] uppercase leading-[var(--heading-leading)] [font-family:var(--font-heading)] [overflow-wrap:anywhere]" />
          </div>
          <div className="relative flex min-w-0 items-end justify-end gap-[1rem] bg-background p-[clamp(1.25rem,2.5vw,2.25rem)] lg:order-3 lg:flex-col lg:items-end lg:justify-end">
            <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(color-mix(in_srgb,var(--foreground)_22%,transparent)_1px,transparent_1.5px)] bg-[length:10px_10px]" />
            <div aria-hidden="true" className="absolute right-0 top-0 hidden size-11 items-center justify-center border-b border-l border-line bg-background lg:flex">
              <div className="flex size-4 items-center justify-center rounded-full border border-foreground/50">
                <div className="size-1.5 rounded-full bg-foreground/60" />
              </div>
            </div>
            <div className="relative flex flex-col gap-[0.5rem] border border-line bg-card px-[1rem] py-[0.75rem] lg:items-start">
              <p className="whitespace-nowrap text-[length:var(--text-small)] leading-none text-muted-foreground [font-family:var(--font-label)]">{counterLabel}</p>
              <p aria-hidden="true" className="text-[length:var(--text-h2)] leading-[0.9] tabular-nums [font-family:var(--font-heading)]">{String(items.length).padStart(2, "0")}</p>
            </div>
          </div>
        </div>

        <ul className="grid grid-cols-1 gap-px overflow-hidden rounded-[var(--radius-card)] border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {tall && (
            <li className="relative min-h-[clamp(18rem,80vw,26rem)] min-w-0 bg-card sm:row-span-2 sm:min-h-0">
              <div aria-hidden="true" className="absolute left-2.5 top-2.5 z-[1] size-2.5 border-l border-t border-foreground/40" />
              <div aria-hidden="true" className="absolute right-2.5 top-2.5 z-[1] size-2.5 border-r border-t border-foreground/40" />
              <div aria-hidden="true" className="absolute bottom-2.5 left-2.5 z-[1] size-2.5 border-b border-l border-foreground/40" />
              <div aria-hidden="true" className="absolute bottom-2.5 right-2.5 z-[1] size-2.5 border-b border-r border-foreground/40" />
              <BlurReveal as="div"
                ref={photoRef}
                className="absolute inset-[clamp(1.25rem,2vw,1.75rem)] overflow-hidden rounded-[var(--radius-image)]"
              >
                <MotionMedia
                  src={imageSrc}
                  alt={imageAlt}
                  loading="lazy"
                  decoding="async"
                  draggable={false}
                  style={{ y: drift }}
                  className="absolute inset-x-0 top-[-10%] h-[120%] w-full object-cover will-change-transform"
                />
              </BlurReveal>
            </li>
          )}
          {items.map((item, index) => (
            <li key={index} className="min-w-0 overflow-hidden bg-card">
              <a href={item.href ?? "#"} className="group flex h-full flex-col">
                <BlurReveal as="div" delay={(index % 4) * 0.1}
                  className="flex h-full flex-col gap-[clamp(1rem,1.6vw,1.375rem)] p-[clamp(1rem,1.6vw,1.5rem)]"
                >
                  <div className="flex items-center justify-between gap-[1rem]">
                    <div aria-hidden="true" className="size-2 shrink-0 bg-foreground" />
                    <p aria-hidden="true" className="text-[length:var(--text-small)] leading-none tabular-nums text-muted-foreground [font-family:var(--font-label)]">{String(index + 1).padStart(2, "0")}</p>
                  </div>
                  <div className="relative p-2.5">
                    <div aria-hidden="true" className="absolute left-0 top-0 size-2.5 border-l border-t border-foreground/40" />
                    <div aria-hidden="true" className="absolute right-0 top-0 size-2.5 border-r border-t border-foreground/40" />
                    <div aria-hidden="true" className="absolute bottom-0 left-0 size-2.5 border-b border-l border-foreground/40" />
                    <div aria-hidden="true" className="absolute bottom-0 right-0 size-2.5 border-b border-r border-foreground/40" />
                    {item.imageSrc ? (
                      <Media
                        src={item.imageSrc}
                        alt={item.imageAlt ?? item.title}
                        loading="lazy"
                        decoding="async"
                        draggable={false}
                        className="aspect-[4/3] w-full rounded-[var(--radius-image)] object-cover"
                      />
                    ) : (
                      <div aria-hidden="true" className="aspect-[4/3] w-full rounded-[var(--radius-image)] border border-foreground/15 bg-[repeating-linear-gradient(135deg,color-mix(in_srgb,var(--foreground)_14%,transparent)_0_1px,transparent_1px_9px)]" />
                    )}
                  </div>
                  <div className="mt-auto flex items-end justify-between gap-[clamp(0.75rem,1.2vw,1rem)]">
                    <div className="flex min-w-0 flex-col gap-[clamp(0.375rem,0.6vw,0.5rem)]">
                      <h3 className="text-balance text-[length:var(--text-label)] uppercase leading-[1.2] [font-family:var(--font-label)] [overflow-wrap:anywhere]">{item.title}</h3>
                      {item.description && (
                        <p className="text-balance text-[length:var(--text-body)] leading-[1.45] text-muted-foreground">{item.description}</p>
                      )}
                    </div>
                    <div
                      aria-hidden="true"
                      className="flex size-9 shrink-0 items-center justify-center rounded-[var(--radius)] bg-foreground text-background transition-colors duration-500 group-hover:bg-accent group-hover:text-foreground"
                    >
                      <svg viewBox="0 0 16 16" fill="none" className="size-4">
                        <path d="M3 8h9M8.5 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square" />
                      </svg>
                    </div>
                  </div>
                </BlurReveal>
              </a>
            </li>
          ))}
          {Array.from({ length: fillCount }, (_, index) => (
            <li
              key={`fill-${index}`}
              aria-hidden="true"
              className={cn(
                "relative hidden min-h-[6rem] bg-background bg-[radial-gradient(color-mix(in_srgb,var(--foreground)_22%,transparent)_1px,transparent_1.5px)] bg-[length:10px_10px]",
                index < f2 ? "sm:block" : "sm:hidden",
                index < f4 ? "lg:block" : "lg:hidden",
              )}
            />
          ))}
        </ul>
      </div>
    </section>
  );
};

export default ServicesTiltBento;
