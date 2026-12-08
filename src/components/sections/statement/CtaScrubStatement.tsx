import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import BlurReveal from "@/components/kit/BlurReveal";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Button = { text: string; href: string };

export type CtaScrubStatementProps = {
  title?: string;
  accentWord?: string;
  tag?: string;
  subline?: string;
  primaryButton?: Button;
  secondaryButton?: Button;
  className?: string;
};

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

export default function CtaScrubStatement({
  title = "Bring your design to life",
  accentWord = "life",
  tag = "Custom Tufting",
  subline = "Prepared for worldwide shipping with full tracking",
  primaryButton = { text: "Start Custom Order", href: "#customizer" },
  secondaryButton,
  className,
}: CtaScrubStatementProps) {
  return (
    <section data-scene aria-label={title} className={cn("relative py-[var(--section-space)] text-foreground", className)}>
      <div className="mx-auto w-[var(--container)]">
        <div className="relative flex flex-col justify-between gap-[clamp(1.5rem,3vw,3rem)] overflow-hidden rounded-[var(--radius-card)] border border-line bg-card p-[clamp(1.5rem,3vw,2.75rem)]">
          {/* Corner badge matching site style */}
          <div aria-hidden="true" className="absolute top-0 right-0 flex size-11 items-center justify-center border-b border-l border-line bg-card">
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
                  className="btn-primary min-h-[3.25rem] sm:max-w-xs flex-1 justify-between gap-3 uppercase font-[family-name:var(--font-label)] text-[length:var(--text-body)]"
                >
                  <span className="btn-label">{primaryButton.text}</span>
                  <PixelChevron />
                </a>
              )}
              {secondaryButton && (
                <a
                  href={secondaryButton.href}
                  aria-label={secondaryButton.text}
                  className="btn-secondary min-h-[3.25rem] sm:max-w-xs flex-1 justify-between gap-3 uppercase font-[family-name:var(--font-label)] text-[length:var(--text-body)]"
                >
                  <span className="btn-label">{secondaryButton.text}</span>
                  <PixelChevron />
                </a>
              )}
            </BlurReveal>
          )}
        </div>
      </div>
    </section>
  );
}
