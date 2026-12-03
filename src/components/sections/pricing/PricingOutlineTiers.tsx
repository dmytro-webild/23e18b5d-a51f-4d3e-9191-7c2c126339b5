import { ArrowRight, Check } from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import BlurReveal from "@/components/kit/BlurReveal";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Stat = { value: string; label: string };

type Plan = {
  tag?: string;
  name: string;
  price: string;
  unit?: string;
  stats?: Stat[];
  features?: string[];
  button?: { text: string; href: string };
};

type PricingOutlineTiersProps = {
  label?: string;
  sublabel?: string;
  title?: string;
  items?: Plan[];
  ariaLabel?: string;
  className?: string;
};


const defaultItems: Plan[] = [
  { tag: "Monthly crate", name: "Starter", price: "€24", unit: "/ month", stats: [{ value: "12", label: "Cans" }, { value: "€4.95", label: "Delivery" }, { value: "2", label: "Flavours" }, { value: "Any time", label: "Pause" }], features: ["Choose your flavours", "Skip any month"], button: { text: "Start a crate", href: "#" } },
  { tag: "Monthly crate", name: "Household", price: "€42", unit: "/ month", stats: [{ value: "24", label: "Cans" }, { value: "Free", label: "Delivery" }, { value: "3", label: "Flavours" }, { value: "Any time", label: "Pause" }], features: ["Choose your flavours", "Skip any month", "New flavours first"], button: { text: "Start a crate", href: "#" } },
  { tag: "Every two weeks", name: "Office", price: "€96", unit: "/ month", stats: [{ value: "72", label: "Cans" }, { value: "Free", label: "Delivery" }, { value: "6", label: "Flavours" }, { value: "On loan", label: "Fridge" }], features: ["One monthly invoice", "Restocked by us", "New flavours first"], button: { text: "Talk to us", href: "#" } },
];

const PricingOutlineTiers = ({ label = "Crates delivered to your door", sublabel, title = "Pick your crate", items = defaultItems, ariaLabel, className }: PricingOutlineTiersProps) => {

  return (
    <section aria-label={ariaLabel ?? title} className={cn("relative py-[var(--section-space)] text-foreground", className)}>
      <div className="mx-auto w-[var(--container)]">
        <div className="grid grid-cols-1 gap-px overflow-hidden rounded-[var(--radius-card)] border border-line bg-line lg:grid-cols-4">
          {label && (
            <BlurReveal as="div"
              className="flex flex-col gap-[0.5rem] bg-background p-[clamp(1.25rem,2vw,1.75rem)] lg:order-2"
            >
              <div className="flex items-center gap-[0.6em] text-[length:var(--text-label)]">
                <div aria-hidden className="size-[0.45em] shrink-0 bg-foreground" />
                <p className="text-balance uppercase leading-[1.15] [font-family:var(--font-label)]">{label}</p>
              </div>
              {sublabel && <p className="pl-[1.05em] text-[length:var(--text-small)] uppercase leading-[1.4] text-muted-foreground [font-family:var(--font-label)]">{sublabel}</p>}
            </BlurReveal>
          )}
          <div className={cn("flex items-center @container justify-center bg-card p-[clamp(1.5rem,3vw,2.75rem)] lg:order-1", label ? "lg:col-span-2" : "lg:col-span-3")}>
            <BlurReveal as="h2" words={title} className="text-balance text-center text-[length:min(var(--text-h1),11cqi)] uppercase leading-[var(--heading-leading)] [font-family:var(--font-heading)] [font-weight:var(--heading-weight)] [overflow-wrap:anywhere]" />
          </div>
          <div className="relative hidden min-h-[8rem] bg-background bg-[radial-gradient(color-mix(in_srgb,var(--foreground)_22%,transparent)_1px,transparent_1.5px)] bg-[length:10px_10px] lg:order-3 lg:block">
            <div aria-hidden className="absolute right-0 top-0 flex size-11 items-center justify-center border-b border-l border-line bg-card">
              <div className="flex size-4 items-center justify-center rounded-full border border-foreground/50">
                <div className="size-1.5 rounded-full bg-foreground/60" />
              </div>
            </div>
            <div aria-hidden className="absolute bottom-[0.625rem] left-[0.625rem] size-2.5 border-b border-l border-foreground/40" />
            <div aria-hidden className="absolute bottom-[0.625rem] right-[0.625rem] size-2.5 border-b border-r border-foreground/40" />
          </div>
        </div>

        <ul className="mt-[clamp(1.5rem,3vw,3rem)] grid grid-cols-1 gap-px overflow-hidden rounded-[var(--radius-card)] border border-line bg-line lg:grid-cols-4">
          {items.map((plan, index) => (
            <BlurReveal as="li" delay={index * 0.1}
              key={`${plan.name}-${index}`}
              className="flex min-w-0 flex-col gap-px bg-line"
            >
              <div className="relative flex flex-col items-center bg-card px-[clamp(1.25rem,2.5vw,2.25rem)] pb-[clamp(1.5rem,2.5vw,2.25rem)] pt-[clamp(3rem,4.5vw,4rem)] text-center">
                {plan.tag && (
                  <p className="absolute left-0 top-0 whitespace-nowrap border-b border-r border-line bg-background px-[0.625rem] py-[0.35rem] text-[length:var(--text-small)] uppercase leading-none [font-family:var(--font-label)]">{plan.tag}</p>
                )}
                <div aria-hidden className="absolute right-[0.625rem] top-[0.625rem] size-2.5 border-r border-t border-foreground/40" />
                <p className="text-balance text-[length:var(--text-label)] uppercase leading-[1.15] [font-family:var(--font-label)] [overflow-wrap:anywhere]">{plan.name}</p>
                <div className="mt-[clamp(0.75rem,1.2vw,1.125rem)] flex flex-wrap items-baseline justify-center gap-x-[0.5rem] gap-y-[0.25rem]">
                  <p className="whitespace-nowrap text-[length:var(--text-h1)] leading-[var(--heading-leading)] [font-family:var(--font-heading)] [font-weight:var(--heading-weight)]">{plan.price}</p>
                  {plan.unit && <p className="whitespace-nowrap text-[length:var(--text-small)] text-muted-foreground [font-family:var(--font-label)]">{plan.unit}</p>}
                </div>
              </div>

              {plan.stats && plan.stats.length > 0 && (
                <div className="grid grid-cols-2 gap-px">
                  {plan.stats.map((stat, statIndex) => (
                    <div
                      key={`${stat.label}-${statIndex}`}
                      className={cn("flex min-w-0 flex-col gap-[0.35rem] bg-card px-[clamp(0.875rem,1.4vw,1.25rem)] py-[clamp(0.75rem,1.2vw,1.125rem)]", plan.stats && plan.stats.length % 2 === 1 && statIndex === plan.stats.length - 1 && "col-span-2")}
                    >
                      <p className="whitespace-nowrap text-[length:var(--text-label)] uppercase leading-[1.1] [font-family:var(--font-label)]">{stat.value}</p>
                      <p className="text-[length:var(--text-small)] uppercase leading-[1.3] text-muted-foreground [font-family:var(--font-label)]">{stat.label}</p>
                    </div>
                  ))}
                </div>
              )}

              <ul className="flex flex-1 flex-col bg-card px-[clamp(0.875rem,1.4vw,1.25rem)] py-[clamp(0.25rem,0.6vw,0.5rem)]">
                {(plan.features ?? []).map((feature, featureIndex) => (
                  <li key={`${feature}-${featureIndex}`} className={cn("flex items-center gap-[0.75rem] py-[clamp(0.625rem,1vw,0.875rem)]", featureIndex > 0 && "border-t border-line")}>
                    <Check aria-hidden className="size-[1rem] shrink-0 text-accent" strokeWidth={2.75} />
                    <p className="min-w-0 text-[length:var(--text-body)] leading-[1.35] [overflow-wrap:anywhere]">{feature}</p>
                  </li>
                ))}
              </ul>

              {plan.button && (
                <div className="bg-card p-[clamp(0.875rem,1.4vw,1.25rem)]">
                  <a href={plan.button.href} className="btn-primary group w-full justify-between">
                    <p className="btn-label">{plan.button.text}</p>
                    <ArrowRight aria-hidden className="size-[1.125rem] shrink-0 transition-transform duration-[var(--dur-fast)] group-hover:translate-x-[0.2rem]" strokeWidth={2} />
                  </a>
                </div>
              )}
            </BlurReveal>
          ))}
          {Array.from({ length: (4 - (items.length % 4)) % 4 }, (_, index) => (
            <li
              key={`fill-${index}`}
              aria-hidden="true"
              className="hidden bg-background bg-[radial-gradient(color-mix(in_srgb,var(--foreground)_22%,transparent)_1px,transparent_1.5px)] bg-[length:10px_10px] lg:block"
            />
          ))}
        </ul>
      </div>
    </section>
  );
};

export default PricingOutlineTiers;
