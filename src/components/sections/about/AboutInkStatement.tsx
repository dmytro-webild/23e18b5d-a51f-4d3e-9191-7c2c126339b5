import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import BlurReveal from "@/components/kit/BlurReveal";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Stat = { value: string; label: string };

type AboutInkStatementProps = {
  label?: string;
  title?: string;
  description?: string;
  stats?: Stat[];
  ariaLabel?: string;
  className?: string;
};

const AboutInkStatement = ({
  label = "About H-Town Rugs",
  title = "Transforming your ideas & logos into handcrafted tufted art",
  description = "At H-Town Rugs, every rug starts with a blank canvas and a tufting gun. We hand-select high-density yarns, trace your artwork or company logo with surgical precision, and carve every detail line by hand for a bold 3D pop effect. Whether you need a custom room decor rug or a crisp logo rug for your brand studio, we deliver museum-quality tufting built for everyday life.",
  stats,
  ariaLabel,
  className,
}: AboutInkStatementProps) => {
  const kpis = stats ? stats.slice(0, 4) : [];
  const hasKpis = kpis.length > 0;

  return (
    <section aria-label={ariaLabel ?? label ?? title} className={cn("relative py-[var(--section-space)] text-foreground", className)}>
      <div className={cn(
        "mx-auto grid w-[var(--container)] gap-px overflow-hidden rounded-[var(--radius-card)] border border-line bg-line",
        hasKpis ? "grid-cols-2 lg:grid-cols-4" : "grid-cols-1"
      )}>
        <div className={cn(
          "relative flex items-center justify-center bg-card px-[clamp(1.25rem,3vw,2.75rem)] py-[clamp(2.5rem,5vw,4.5rem)] text-center",
          hasKpis ? "col-span-2 lg:col-span-4" : "w-full"
        )}>
          <div aria-hidden="true" className="absolute left-2.5 top-2.5 size-2.5 border-l border-t border-foreground/40" />
          <div aria-hidden="true" className="absolute bottom-2.5 left-2.5 size-2.5 border-b border-l border-foreground/40" />
          <div aria-hidden="true" className="absolute bottom-2.5 right-2.5 size-2.5 border-b border-r border-foreground/40" />
          <div aria-hidden="true" className="absolute right-0 top-0 flex size-11 items-center justify-center border-b border-l border-line bg-card">
            <div className="flex size-4 items-center justify-center rounded-full border border-foreground/50">
              <div className="size-1.5 rounded-full bg-foreground/60" />
            </div>
          </div>
          <BlurReveal
            as="h2"
            words={title}
            wordClassName="max-w-full pb-[0.1em] [overflow-wrap:anywhere]"
            className="max-w-[22em] text-balance text-[length:var(--text-h2)] uppercase leading-[var(--heading-leading)] tracking-[var(--heading-tracking)] [font-family:var(--font-heading)] [font-weight:var(--heading-weight)]"
          />
        </div>

        <div className={cn(
          "flex flex-col justify-between gap-[clamp(1.5rem,3vw,3rem)] bg-card p-[clamp(1.5rem,3vw,3rem)]",
          hasKpis ? (kpis.length > 2 ? "col-span-2 lg:row-span-2" : "col-span-2") : "w-full"
        )}>
          {label && (
            <BlurReveal className="flex min-w-0 items-center gap-[0.6em] text-[length:var(--text-label)]">
              <div aria-hidden="true" className="size-[0.45em] shrink-0 bg-foreground" />
              <p className="min-w-0 text-balance uppercase leading-[1.2] [font-family:var(--font-label)] [overflow-wrap:anywhere]">{label}</p>
            </BlurReveal>
          )}
          {description && (
            <BlurReveal as="p" delay={0.1} className="max-w-[46em] text-pretty text-[length:var(--text-body)] leading-[1.6] text-foreground">
              {description}
            </BlurReveal>
          )}
        </div>

        {hasKpis && kpis.map((stat, index) => (
          <div key={index} className={cn("min-w-0 bg-card", kpis.length % 2 === 1 && index === kpis.length - 1 && "col-span-2")}>
            <BlurReveal
              delay={index * 0.1}
              className="flex h-full flex-col justify-between gap-[clamp(1.75rem,3.5vw,3rem)] p-[clamp(1rem,1.6vw,1.5rem)]"
            >
              <div className="flex items-center justify-between gap-[1rem]">
                <div aria-hidden="true" className="size-2 shrink-0 bg-foreground" />
                <p aria-hidden="true" className="text-[length:var(--text-small)] leading-none tabular-nums text-muted-foreground [font-family:var(--font-label)]">{String(index + 1).padStart(2, "0")}</p>
              </div>
              <div className="flex min-w-0 flex-col gap-[0.5em]">
                <p className="min-w-0 text-[clamp(1.1rem,3.5vw,var(--text-h2))] sm:text-[length:var(--text-h2)] uppercase leading-[1.0] tabular-nums [font-family:var(--font-heading)] [overflow-wrap:anywhere] break-words">{stat.value}</p>
                <p className="text-[length:var(--text-small)] uppercase leading-[1.3] text-muted-foreground [font-family:var(--font-label)]">{stat.label}</p>
              </div>
            </BlurReveal>
          </div>
        ))}
      </div>
    </section>
  );
};

export default AboutInkStatement;
