import { ArrowRight } from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import BlurReveal from "@/components/kit/BlurReveal";
import Media from "@/components/kit/Media";
import { useSiteForm } from "@/components/kit/submitForm";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Fields = { name?: string; email?: string; message?: string };

type ContactOutlineFormProps = {
  title?: string;
  fields?: Fields;
  button?: { text: string };
  note?: string;
  successText?: string;
  sendingText?: string;
  errorText?: string;
  imageSrc?: string;
  imageAlt?: string;
  className?: string;
};


const ContactOutlineForm = ({
  title = "Get a case to your door",
  fields,
  button = { text: "Send message" },
  note = "*We reply within two working days",
  successText = "Sent, thank you",
  sendingText = "Sending...",
  errorText = "Not sent, please try again",
  imageSrc = "https://images.pexels.com/photos/9218551/pexels-photo-9218551.jpeg?auto=compress&cs=tinysrgb&w=1200",
  imageAlt = "",
  className,
}: ContactOutlineFormProps) => {
  const labels = { name: "Name", email: "Email", message: "Message", ...fields };
  const form = useSiteForm();

  return (
    <section aria-label={title} className={cn("relative py-[var(--section-space)] text-foreground", className)}>
      <div className="mx-auto w-[var(--container)]">
        <div className="grid grid-cols-1 gap-px overflow-hidden rounded-[var(--radius-card)] border border-line bg-line lg:grid-cols-4">
          <div className="flex items-center @container justify-center bg-card p-[clamp(1.5rem,3vw,2.75rem)] lg:col-span-3">
            <BlurReveal as="h2" words={title} className="text-balance text-center text-[length:min(var(--text-h1),11cqi)] uppercase leading-[var(--heading-leading)] [font-family:var(--font-heading)] [font-weight:var(--heading-weight)] [overflow-wrap:anywhere]" />
          </div>
          <div className="relative hidden min-h-[8rem] bg-background bg-[radial-gradient(color-mix(in_srgb,var(--foreground)_22%,transparent)_1px,transparent_1.5px)] bg-[length:10px_10px] lg:block">
            <div aria-hidden className="absolute right-0 top-0 flex size-11 items-center justify-center border-b border-l border-line bg-card">
              <div className="flex size-4 items-center justify-center rounded-full border border-foreground/50">
                <div className="size-1.5 rounded-full bg-foreground/60" />
              </div>
            </div>
            <div aria-hidden className="absolute bottom-[0.625rem] left-[0.625rem] size-2.5 border-b border-l border-foreground/40" />
            <div aria-hidden className="absolute bottom-[0.625rem] right-[0.625rem] size-2.5 border-b border-r border-foreground/40" />
          </div>
        </div>

        <BlurReveal as="form" onSubmit={form.onSubmit}
          className="mt-[clamp(1.5rem,3vw,3rem)] grid grid-cols-1 gap-px overflow-hidden rounded-[var(--radius-card)] border border-line bg-line lg:grid-cols-4"
        >
          {form.honeypot}
          <label className="flex flex-col gap-[0.75rem] bg-card p-[clamp(1.25rem,2vw,1.75rem)] lg:col-start-1 lg:row-start-1">
            <div className="text-[length:var(--text-small)] uppercase leading-none text-muted-foreground [font-family:var(--font-label)]"><p aria-hidden="true" className="inline">01 /</p>{" "}<p className="inline">{labels.name}</p></div>
            <input
              type="text"
              name="name"
              autoComplete="name"
              required
              className="h-11 w-full border-b border-line bg-transparent text-[length:var(--text-body)] outline-none transition-colors duration-[var(--dur-fast)] focus:border-accent"
            />
          </label>
          <label className="flex flex-col gap-[0.75rem] bg-card p-[clamp(1.25rem,2vw,1.75rem)] lg:col-start-2 lg:row-start-1">
            <div className="text-[length:var(--text-small)] uppercase leading-none text-muted-foreground [font-family:var(--font-label)]"><p aria-hidden="true" className="inline">02 /</p>{" "}<p className="inline">{labels.email}</p></div>
            <input
              type="email"
              name="email"
              autoComplete="email"
              required
              className="h-11 w-full border-b border-line bg-transparent text-[length:var(--text-body)] outline-none transition-colors duration-[var(--dur-fast)] focus:border-accent"
            />
          </label>
          <label className="flex flex-col gap-[0.75rem] bg-card p-[clamp(1.25rem,2vw,1.75rem)] lg:col-span-2 lg:col-start-1 lg:row-start-2">
            <div className="text-[length:var(--text-small)] uppercase leading-none text-muted-foreground [font-family:var(--font-label)]"><p aria-hidden="true" className="inline">03 /</p>{" "}<p className="inline">{labels.message}</p></div>
            <textarea
              name="message"
              rows={6}
              required
              className="min-h-[9rem] w-full flex-1 resize-none border-b border-line bg-transparent py-[0.5rem] text-[length:var(--text-body)] leading-[1.5] outline-none transition-colors duration-[var(--dur-fast)] focus:border-accent"
            />
          </label>
          <div className="flex flex-col-reverse items-stretch gap-[1rem] bg-card p-[clamp(1.25rem,2vw,1.75rem)] lg:col-span-2 lg:col-start-1 lg:row-start-3 lg:flex-row lg:items-center lg:justify-between">
            {note && <p className="text-balance text-[length:var(--text-small)] uppercase leading-[1.4] text-muted-foreground [font-family:var(--font-label)]">{note}</p>}
            <button type="submit" disabled={form.sent || form.sending} aria-live="polite" className="btn-primary group shrink-0">
              <p className="btn-label">{form.sent ? successText : form.sending ? sendingText : form.failed ? errorText : button.text}</p>
              <ArrowRight aria-hidden className="size-[1.125rem] shrink-0 transition-transform duration-[var(--dur-fast)] group-hover:translate-x-[0.2rem]" strokeWidth={2} />
            </button>
          </div>
          <div className="relative bg-card p-[clamp(1.5rem,2.5vw,2.25rem)] lg:col-span-2 lg:col-start-3 lg:row-span-3 lg:row-start-1">
            <div aria-hidden className="absolute left-[0.625rem] top-[0.625rem] size-2.5 border-l border-t border-accent" />
            <div aria-hidden className="absolute bottom-[0.625rem] left-[0.625rem] size-2.5 border-b border-l border-accent" />
            <div aria-hidden className="absolute bottom-[0.625rem] right-[0.625rem] size-2.5 border-b border-r border-accent" />
            <div className="relative aspect-[4/3] overflow-hidden rounded-[var(--radius-image)] lg:aspect-auto lg:size-full">
              <Media src={imageSrc} alt={imageAlt} loading="lazy" decoding="async" className="absolute inset-0 size-full object-cover" />
            </div>
            <div aria-hidden className="absolute right-0 top-0 flex size-11 items-center justify-center rounded-bl-[var(--radius)] border-b border-l border-line bg-card">
              <div className="flex size-4 items-center justify-center rounded-full border border-foreground/50">
                <div className="size-1.5 rounded-full bg-foreground/60" />
              </div>
            </div>
          </div>
        </BlurReveal>
      </div>
    </section>
  );
};

export default ContactOutlineForm;
