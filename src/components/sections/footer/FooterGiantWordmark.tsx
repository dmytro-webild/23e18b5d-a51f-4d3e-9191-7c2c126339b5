import { useEffect, useRef } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { useKitMotion } from "@/components/kit/kitMotion";
import BlurReveal from "@/components/kit/BlurReveal";
import { useSiteForm } from "@/components/kit/submitForm";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Link = { label: string; href: string };
type Column = { title: string; links: Link[] };
type Legal = { text?: string; links?: Link[] };
type Subscribe = { title?: string; placeholder?: string; note?: string; button?: string };

type FooterGiantWordmarkProps = {
  brand?: string;
  description?: string;
  subscribe?: Subscribe;
  successText?: string;
  sendingText?: string;
  errorText?: string;
  columns?: Column[];
  socials?: Link[];
  legal?: Legal;
  className?: string;
};

const FooterGiantWordmark = ({
  brand = "Fieldwater",
  description,
  subscribe,
  successText = "Subscribed, thank you",
  sendingText = "Sending...",
  errorText = "Not sent, please try again",
  columns = [],
  socials = [],
  legal,
  className,
}: FooterGiantWordmarkProps) => {
  const reduce = useReducedMotion();
  const kit = useKitMotion();
  const markRef = useRef<HTMLHeadingElement>(null);
  const wordRef = useRef<HTMLDivElement>(null);
  const form = useSiteForm();
  const linkCells = columns.length + (socials.length > 0 ? 1 : 0);
  const lgFill = linkCells > 0 ? (4 - (linkCells % 4)) % 4 : 0;
  const smFill = linkCells % 2;
  const hasLegal = !!legal?.text || (legal?.links?.length ?? 0) > 0;
  const hasTopContent = !!description || !!subscribe || (columns && columns.length > 0) || (socials && socials.length > 0);

  useEffect(() => {
    const mark = markRef.current;
    const word = wordRef.current;
    if (!mark || !word) return;
    const fit = () => {
      mark.style.fontSize = "100px";
      const style = getComputedStyle(mark);
      const room = mark.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight);
      const size = Math.min(window.innerWidth * 0.2, room / Math.max(word.scrollWidth / 100, 0.01));
      mark.style.fontSize = `${Math.floor(size)}px`;
    };
    fit();
    document.fonts?.ready.then(fit);
    const observer = new ResizeObserver(fit);
    observer.observe(mark);
    return () => observer.disconnect();
  }, [brand]);


  let charIndex = 0;

  return (
    <section aria-label="Footer" className={cn("relative overflow-x-clip py-[var(--section-space)] text-foreground", className)}>
      <div className="mx-auto w-[var(--container)]">
        {hasTopContent ? (
          <div className="grid grid-cols-2 gap-px overflow-hidden rounded-[var(--radius-card)] border border-line bg-line lg:grid-cols-4">
            <div className={cn("relative flex flex-col gap-3 bg-card p-[clamp(1.25rem,2.5vw,2.25rem)] [container-type:inline-size]", subscribe ? "col-span-2 lg:col-span-1" : "col-span-2 lg:col-span-4")}>
              <div aria-hidden className="absolute left-2.5 top-2.5 size-2.5 border-l border-t border-accent" />
              <div aria-hidden className="absolute right-2.5 top-2.5 size-2.5 border-r border-t border-accent" />
              <div aria-hidden className="absolute bottom-2.5 left-2.5 size-2.5 border-b border-l border-accent" />
              <div aria-hidden className="absolute bottom-2.5 right-2.5 size-2.5 border-b border-r border-accent" />
              <BlurReveal as="p" className="text-[length:min(var(--text-h3),8cqi)] uppercase leading-[0.95] [font-family:var(--font-heading)] [overflow-wrap:anywhere]">{brand}</BlurReveal>
              {description && <BlurReveal as="p" delay={0.1} className="max-w-[24rem] text-balance text-[length:var(--text-body)] leading-[1.5] text-muted-foreground">{description}</BlurReveal>}
            </div>

            {subscribe && (
              <form onSubmit={form.onSubmit} className="col-span-2 flex flex-col gap-[clamp(1.25rem,2vw,1.75rem)] bg-card p-[clamp(1.25rem,2.5vw,2.25rem)] lg:col-span-3 lg:grid lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-x-[clamp(2rem,5vw,6rem)]">
                {form.honeypot}
                <BlurReveal as="div" className="flex min-w-0 flex-col gap-[clamp(1rem,1.5vw,1.5rem)]">
                  {subscribe.title && <p className="text-balance text-[length:var(--text-label)] uppercase leading-[1.15] [font-family:var(--font-label)]">{subscribe.title}</p>}
                  <input
                    type="email"
                    name="email"
                    required
                    aria-label={subscribe.placeholder ?? "E-mail"}
                    placeholder={subscribe.placeholder}
                    className="w-full border-b border-foreground/40 bg-transparent pb-3 text-[length:var(--text-body-lg)] leading-[1.3] outline-none transition-colors duration-[var(--dur-fast)] placeholder:text-muted-foreground focus:border-foreground"
                  />
                </BlurReveal>
                <BlurReveal as="div" delay={0.1} className="flex flex-col gap-3 lg:items-end lg:justify-between">
                  {subscribe.note && <p className="text-[length:var(--text-small)] uppercase leading-[1.4] text-muted-foreground [font-family:var(--font-label)]">{subscribe.note}</p>}
                  {subscribe.button && (
                    <button type="submit" disabled={form.sent || form.sending} aria-live="polite" className="btn-primary w-full whitespace-nowrap lg:w-auto lg:min-w-[11rem]">
                      {form.sent ? successText : form.sending ? sendingText : form.failed ? errorText : subscribe.button}
                    </button>
                  )}
                </BlurReveal>
              </form>
            )}

            {columns.map((column, index) => (
              <div key={index} className="flex min-w-0 flex-col gap-[clamp(1rem,1.5vw,1.5rem)] bg-card p-[clamp(1.25rem,2.5vw,2.25rem)]">
                <BlurReveal as="p" delay={index * 0.1} className="whitespace-nowrap text-[length:var(--text-small)] uppercase leading-none text-muted-foreground [font-family:var(--font-label)]">{column.title}</BlurReveal>
                <BlurReveal as="ul" delay={index * 0.1 + 0.05} className="flex flex-col gap-2.5">
                  {column.links.map((link, linkIndex) => (
                    <li key={linkIndex}>
                      <a href={link.href} className="text-[length:var(--text-body)] leading-[1.4] transition-opacity duration-[var(--dur-fast)] hover:opacity-50 [overflow-wrap:anywhere]">
                        {link.label}
                      </a>
                    </li>
                  ))}
                </BlurReveal>
              </div>
            ))}

            {socials.length > 0 && (
              <div className="flex min-w-0 flex-col bg-card p-[clamp(1.25rem,2.5vw,2.25rem)] lg:items-end">
                <BlurReveal as="ul" delay={columns.length * 0.1} className="flex flex-col gap-2.5 lg:items-end">
                  {socials.map((link, index) => (
                    <li key={index}>
                      <a href={link.href} target="_blank" rel="noreferrer" className="flex items-center gap-1.5 whitespace-nowrap text-[length:var(--text-small)] uppercase leading-[1.4] transition-opacity duration-[var(--dur-fast)] hover:opacity-50 [font-family:var(--font-label)]">
                        <p>{link.label}</p>
                        <ArrowUpRight aria-hidden strokeWidth={1.75} className="size-[1.1em] text-accent" />
                      </a>
                    </li>
                  ))}
                </BlurReveal>
              </div>
            )}

            {Array.from({ length: Math.max(lgFill, smFill) }).map((_, index) => (
              <div
                key={`fill-${index}`}
                aria-hidden
                className={cn(
                  "min-h-[6rem] bg-card bg-[radial-gradient(color-mix(in_srgb,var(--foreground)_22%,transparent)_1px,transparent_1.5px)] bg-[length:10px_10px]",
                  index < smFill ? "block" : "hidden",
                  index < lgFill ? "lg:block" : "lg:hidden",
                )}
              />
            ))}

            {hasLegal && (
              <BlurReveal as="div" className="col-span-2 flex flex-col gap-3 bg-card px-[clamp(1.25rem,2.5vw,2.25rem)] py-[clamp(1rem,1.5vw,1.5rem)] lg:col-span-4 lg:flex-row lg:items-center lg:justify-between">
                {legal?.text && <p className="text-balance text-[length:var(--text-small)] uppercase leading-[1.4] text-muted-foreground [font-family:var(--font-label)]">{legal.text}</p>}
                {legal?.links && legal.links.length > 0 && (
                  <ul className="flex flex-wrap gap-x-[clamp(1rem,2vw,1.5rem)] gap-y-2">
                    {legal.links.map((link, index) => (
                      <li key={index}>
                        <a href={link.href} className="whitespace-nowrap text-[length:var(--text-small)] uppercase leading-[1.4] transition-opacity duration-[var(--dur-fast)] hover:opacity-50 [font-family:var(--font-label)]">
                          {link.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                )}
              </BlurReveal>
            )}
          </div>
        ) : (
          hasLegal && (
            <BlurReveal as="div" className="flex flex-col gap-3 rounded-[var(--radius-card)] border border-line bg-card px-[clamp(1.25rem,2.5vw,2.25rem)] py-[clamp(1rem,1.5vw,1.5rem)] lg:flex-row lg:items-center lg:justify-between">
              {legal?.text && <p className="text-balance text-[length:var(--text-small)] uppercase leading-[1.4] text-muted-foreground [font-family:var(--font-label)]">{legal.text}</p>}
              {legal?.links && legal.links.length > 0 && (
                <ul className="flex flex-wrap gap-x-[clamp(1rem,2vw,1.5rem)] gap-y-2">
                  {legal.links.map((link, index) => (
                    <li key={index}>
                      <a href={link.href} className="whitespace-nowrap text-[length:var(--text-small)] uppercase leading-[1.4] transition-opacity duration-[var(--dur-fast)] hover:opacity-50 [font-family:var(--font-label)]">
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </BlurReveal>
          )
        )}

        {brand.includes("\n") ? (
          <motion.h2
            aria-label={brand.replace(/\n/g, " ")}
            initial={reduce ? false : "hidden"}
            whileInView="show"
            viewport={{ once: true, margin: "0px 0px -5% 0px" }}
            className="relative flex flex-col items-center justify-center overflow-hidden rounded-[var(--radius-card)] border border-line bg-card px-[clamp(1.25rem,3vw,3rem)] py-[clamp(2.5rem,5vw,4.5rem)] text-center [font-family:var(--font-heading)] [font-weight:var(--heading-weight)]"
          >
            <div aria-hidden="true" className="absolute inset-0 bg-card" />
            <div className="relative z-10 flex flex-col items-center justify-center text-center gap-3.5 max-w-[54rem]">
              {brand.split("\n").map((line, lineIdx, arr) => {
                if (!line.trim()) return null;
                const isSincerely = line.trim().toLowerCase() === "sincerely,";
                const isSignature = lineIdx === arr.length - 1 && arr.length > 1;

                return (
                  <motion.p
                    key={lineIdx}
                    variants={{ hidden: { opacity: 0, y: 15 }, show: { opacity: 1, y: 0 } }}
                    transition={{ duration: kit.slow, ease: kit.ease, delay: lineIdx * 0.1 }}
                    className={cn(
                      "uppercase text-balance [font-family:var(--font-heading)]",
                      isSincerely
                        ? "text-[clamp(0.95rem,1.8vw,1.35rem)] text-muted-foreground tracking-wider pt-2"
                        : isSignature
                        ? "text-[clamp(1.5rem,3.8vw,2.75rem)] text-foreground tracking-wider pt-1"
                        : "text-[clamp(1.15rem,2.8vw,2.15rem)] leading-[1.3] text-foreground"
                    )}
                  >
                    {line}
                  </motion.p>
                );
              })}
            </div>
            <div aria-hidden="true" className="absolute left-2.5 top-2.5 size-2 bg-accent" />
            <div aria-hidden="true" className="absolute right-2.5 top-2.5 size-2 bg-accent" />
            <div aria-hidden="true" className="absolute bottom-2.5 left-2.5 size-2 bg-accent" />
            <div aria-hidden="true" className="absolute bottom-2.5 right-2.5 size-2 bg-accent" />
          </motion.h2>
        ) : (
          <motion.h2
            ref={markRef}
            aria-label={brand}
            initial={reduce ? false : "hidden"}
            whileInView="show"
            viewport={{ once: true, margin: "0px 0px -5% 0px" }}
            className="relative flex items-center justify-center overflow-hidden rounded-[var(--radius-card)] border border-line px-[clamp(1.25rem,3vw,3rem)] py-[clamp(2rem,4vw,4rem)] text-[length:var(--text-display)] uppercase leading-[0.9] [font-family:var(--font-heading)] [font-weight:var(--heading-weight)]"
          >
            <div aria-hidden="true" className="absolute inset-0 bg-card" />
            <div ref={wordRef} aria-hidden="true" className="relative flex whitespace-nowrap pb-[0.15em] -mb-[0.15em]">
              {Array.from(brand).map((char) => {
                const key = charIndex++;
                return (
                  <motion.div
                    key={key}
                    variants={{ hidden: { opacity: 0, y: "50%" }, show: { opacity: 1, y: 0 } }}
                    transition={{ duration: kit.slow, ease: kit.ease, delay: key * 0.035 }}
                    className="inline-block whitespace-pre"
                  >
                    {char}
                  </motion.div>
                );
              })}
            </div>
            <div aria-hidden="true" className="absolute left-2.5 top-2.5 size-2 bg-accent" />
            <div aria-hidden="true" className="absolute right-2.5 top-2.5 size-2 bg-accent" />
            <div aria-hidden="true" className="absolute bottom-2.5 left-2.5 size-2 bg-accent" />
            <div aria-hidden="true" className="absolute bottom-2.5 right-2.5 size-2 bg-accent" />
          </motion.h2>
        )}
      </div>

    </section>
  );
};

export default FooterGiantWordmark;
