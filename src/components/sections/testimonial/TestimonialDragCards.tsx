import { useCallback, useEffect, useRef, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import type { EmblaCarouselType } from "embla-carousel";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { usePreloadImages } from "@/components/kit/kitMotion";
import BlurReveal from "@/components/kit/BlurReveal";
import Media from "@/components/kit/Media";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Testimonial = { quote: string; name: string; role?: string; imageSrc?: string; imageAlt?: string };

type TestimonialDragCardsProps = {
  title?: string;
  tag?: string;
  subline?: string;
  asideImageSrc?: string;
  asideImageAlt?: string;
  items?: Testimonial[];
  ariaLabel?: string;
  className?: string;
};


const defaultItems: Testimonial[] = [
  { quote: "Clean, sharp and never too sweet. It is the only can that made it onto our counter for good.", name: "Sanne Bakker", role: "Owner, Corner Deli", imageSrc: "https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=400" },
  { quote: "Our guests ask for it by name now. The bubbles hold up long after the can is open.", name: "Jonas Reid", role: "Bar manager", imageSrc: "https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=400" },
  { quote: "Short list of ingredients, honest taste and a can that looks good on every shelf.", name: "Mara Voss", role: "Buyer, Fresh Market", imageSrc: "https://images.pexels.com/photos/1036623/pexels-photo-1036623.jpeg?auto=compress&cs=tinysrgb&w=400" },
];

const PixelChevron = ({ flip }: { flip?: boolean }) => (
  <svg viewBox="0 0 20 20" fill="none" aria-hidden className={cn("size-4", flip && "-scale-x-100")}>
    <path
      d="M14.32 2.91a.91.91 0 0 0-.91-.91h-1.83a.91.91 0 0 0-.91.91v1.37a.91.91 0 0 1-.92.92H8.38a.91.91 0 0 0-.92.91v1.37a.91.91 0 0 1-.91.92H5.18a.91.91 0 0 0-.92.91v1.83c0 .5.41.91.92.91h1.83c.5 0 .91.41.91.92v.91c0 .51.41.92.92.92h1.37c.5 0 .91.41.91.91v1.37c0 .51.41.92.92.92h1.83c.5 0 .91-.41.91-.92v-1.82a.91.91 0 0 0-.91-.92h-1.37a.91.91 0 0 1-.92-.91v-1.37a.91.91 0 0 0-.91-.92H8.84a.91.91 0 0 1-.92-.91v-.46c0-.5.41-.91.92-.91h1.37c.5 0 .91-.41.91-.92V6.57c0-.5.41-.91.92-.91h1.37c.5 0 .91-.41.91-.92V2.91Z"
      fill="currentColor"
    />
  </svg>
);

const TestimonialDragCards = ({
  title = "Loved on every shelf it lands on",
  tag = "Heard at the counter",
  subline,
  asideImageSrc,
  asideImageAlt = "",
  items = defaultItems,
  ariaLabel,
  className,
}: TestimonialDragCardsProps) => {
  const sectionRef = useRef<HTMLElement>(null);
  usePreloadImages(sectionRef);
  const [emblaRef, emblaApi] = useEmblaCarousel({ dragFree: true, align: "start", containScroll: "trimSnaps" });
  const [edges, setEdges] = useState({ prev: false, next: false });

  const onSelect = useCallback((api: EmblaCarouselType) => {
    setEdges({ prev: api.canScrollPrev(), next: api.canScrollNext() });
  }, []);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect(emblaApi);
    emblaApi.on("select", onSelect).on("reInit", onSelect).on("settle", onSelect);
    return () => {
      emblaApi.off("select", onSelect).off("reInit", onSelect).off("settle", onSelect);
    };
  }, [emblaApi, onSelect]);

  const total = String(items.length).padStart(2, "0");


  return (
    <section ref={sectionRef} aria-label={ariaLabel ?? title} className={cn("relative py-[var(--section-space)] text-foreground", className)}>
      <div className="mx-auto w-[var(--container)]">
        <div className="grid grid-cols-1 gap-px overflow-hidden rounded-[var(--radius-card)] border border-line bg-line lg:grid-cols-4">
          {tag && (
            <BlurReveal as="div" className="flex flex-col gap-2 bg-background p-[clamp(1.25rem,2.5vw,2.25rem)] lg:col-start-3 lg:row-start-1">
              <div className="flex items-center gap-2">
                <div aria-hidden className="size-[0.45em] shrink-0 bg-foreground text-[length:var(--text-label)]" />
                <p className="text-balance text-[length:var(--text-label)] uppercase leading-[1.15] [font-family:var(--font-label)]">{tag}</p>
              </div>
              {subline && <p className="text-balance pl-[calc(0.45*var(--text-label)+0.5rem)] text-[length:var(--text-small)] leading-[1.4] text-muted-foreground [font-family:var(--font-label)]">{subline}</p>}
            </BlurReveal>
          )}

          <div className={cn("relative flex items-center @container justify-center bg-card p-[clamp(1.5rem,3vw,2.75rem)] lg:row-start-1", tag ? "lg:col-span-2 lg:col-start-1" : "lg:col-span-3 lg:col-start-1")}>
            <BlurReveal as="h2" words={title} className="text-balance text-center text-[length:min(var(--text-h1),11cqi)] uppercase leading-[var(--heading-leading)] [font-family:var(--font-heading)] [font-weight:var(--heading-weight)] [overflow-wrap:anywhere]" />
          </div>

          <div className="relative flex flex-col bg-background bg-[radial-gradient(color-mix(in_srgb,var(--foreground)_22%,transparent)_1px,transparent_1.5px)] bg-[length:10px_10px] lg:col-start-4 lg:row-start-1">
            <div className="relative h-[clamp(9rem,45vw,13rem)] lg:h-auto lg:min-h-[9rem] lg:flex-1">
              <div aria-hidden className="absolute left-2.5 top-2.5 size-2.5 border-l border-t border-foreground/40" />
              <div aria-hidden className="absolute right-2.5 top-2.5 size-2.5 border-r border-t border-foreground/40" />
              <div aria-hidden className="absolute bottom-2.5 left-2.5 size-2.5 border-b border-l border-foreground/40" />
              <div aria-hidden className="absolute bottom-2.5 right-2.5 size-2.5 border-b border-r border-foreground/40" />
              {asideImageSrc ? (
                <div className="absolute inset-[1.375rem] overflow-hidden rounded-[var(--radius-image)]">
                  <Media src={asideImageSrc} alt={asideImageAlt} loading="lazy" decoding="async" draggable={false} className="size-full object-cover" />
                </div>
              ) : (
                <div aria-hidden className="absolute right-0 top-0 flex size-11 items-center justify-center border-b border-l border-line bg-card">
                  <div className="flex size-4 items-center justify-center rounded-full border border-foreground/40">
                    <div className="size-1.5 rounded-full bg-foreground/60" />
                  </div>
                </div>
              )}
            </div>
            <div className="flex items-center justify-between border-t border-line bg-background">
              <p aria-hidden="true" className="whitespace-nowrap px-[clamp(1rem,1.5vw,1.25rem)] text-[length:var(--text-small)] tabular-nums text-muted-foreground [font-family:var(--font-label)]">{total} voices</p>
              <div className="flex border-l border-line">
                <button
                  type="button"
                  aria-label="Previous"
                  disabled={!edges.prev}
                  onClick={() => emblaApi?.scrollPrev()}
                  className="flex size-11 items-center justify-center bg-card text-foreground transition-colors duration-[var(--dur-fast)] disabled:cursor-not-allowed disabled:text-foreground/30 enabled:hover:bg-accent enabled:hover:text-accent-foreground"
                >
                  <PixelChevron />
                </button>
                <button
                  type="button"
                  aria-label="Next"
                  disabled={!edges.next}
                  onClick={() => emblaApi?.scrollNext()}
                  className="flex size-11 items-center justify-center border-l border-line bg-card text-foreground transition-colors duration-[var(--dur-fast)] disabled:cursor-not-allowed disabled:text-foreground/30 enabled:hover:bg-accent enabled:hover:text-accent-foreground"
                >
                  <PixelChevron flip />
                </button>
              </div>
            </div>
          </div>
        </div>

        <div ref={emblaRef} className="mt-[clamp(1.5rem,3vw,3rem)] cursor-grab overflow-hidden active:cursor-grabbing">
          <ul
            className="-ml-[var(--gap)] flex touch-pan-y"
>
            {items.map((item, index) => (
              <li key={`${item.name}-${index}`} className="flex min-w-0 shrink-0 grow-0 basis-[88%] pl-[var(--gap)] lg:basis-1/2 xl:basis-1/3">
                <BlurReveal as="div" delay={Math.min(index, 5) * 0.1}
                  className="flex w-full select-none flex-col overflow-hidden rounded-[var(--radius-card)] border border-line bg-card"
                >
                  <div className="flex items-center gap-[clamp(1rem,1.5vw,1.5rem)] p-[clamp(1.25rem,2vw,1.75rem)]">
                    {item.imageSrc && (
                      <div className="size-[clamp(4.5rem,6vw,5.5rem)] shrink-0 overflow-hidden rounded-[var(--radius-image)] [clip-path:polygon(0.875rem_0,100%_0,100%_100%,0_100%,0_0.875rem)]">
                        <Media src={item.imageSrc} alt={item.imageAlt ?? item.name} loading="lazy" decoding="async" draggable={false} className="size-full object-cover" />
                      </div>
                    )}
                    <div className="flex min-w-0 flex-col gap-2">
                      <p className="text-balance text-[length:var(--text-label)] uppercase leading-[1.1] [font-family:var(--font-label)] [overflow-wrap:anywhere]">{item.name}</p>
                      {item.role && <p className="text-balance text-[length:var(--text-body)] leading-[1.35] text-muted-foreground">{item.role}</p>}
                    </div>
                  </div>
                  <div className="flex flex-1">
                    <p className="min-w-0 flex-1 text-pretty px-[clamp(1.25rem,2vw,1.75rem)] pb-[clamp(1.5rem,2.5vw,2.25rem)] pt-[clamp(0.5rem,1vw,1rem)] text-[length:var(--text-body)] leading-[1.55] [overflow-wrap:anywhere]">
                      &ldquo;{item.quote}&rdquo;
                    </p>
                    <div className="mt-[clamp(0.5rem,1vw,1rem)] flex w-[clamp(2.75rem,4.5vw,4rem)] shrink-0 flex-col items-center justify-between border-l border-t border-line py-[clamp(0.75rem,1.25vw,1.25rem)]">
                      <div aria-hidden className="size-1.5 bg-accent" />
                      <p aria-hidden="true" className="whitespace-nowrap text-[length:var(--text-small)] tabular-nums text-muted-foreground [font-family:var(--font-label)] [writing-mode:vertical-rl]">
                        {String(index + 1).padStart(2, "0")} / {total}
                      </p>
                    </div>
                  </div>
                </BlurReveal>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default TestimonialDragCards;
