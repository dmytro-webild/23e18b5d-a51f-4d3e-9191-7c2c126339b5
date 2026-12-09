import { Instagram, Mail, ArrowRight, MessageSquare } from "lucide-react";

export default function ContactUsSection() {
  return (
    <section id="contact" className="py-20 bg-transparent relative border-t border-border">
      <div className="w-[var(--container)] mx-auto px-4">
        {/* Header */}
        <div className="max-w-3xl mb-12">
          <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-accent mb-3">
            <MessageSquare className="w-4 h-4" />
            <span>Get in Touch</span>
          </div>
          <h2 className="font-heading text-[length:var(--text-h1)] uppercase leading-tight">
            Contact H-Town Rugs
          </h2>
          <p className="mt-4 text-muted-foreground text-[length:var(--text-body-lg)] leading-relaxed">
            Have a question about custom tufted rugs, size options, bulk orders, or logo design specs? Reach out on Instagram or email us directly.
          </p>
        </div>

        {/* Direct Contact Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {/* Instagram Card */}
          <a
            href="https://www.instagram.com/htownrugs/"
            target="_blank"
            rel="noopener noreferrer"
            className="kit-card p-6 rounded-2xl border border-border bg-card hover:border-accent transition-all block group flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between">
                <div className="w-12 h-12 rounded-xl bg-accent/10 border border-accent/20 text-accent flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Instagram className="w-6 h-6" />
                </div>
                <ArrowRight className="w-5 h-5 text-muted-foreground group-hover:text-accent group-hover:translate-x-1 transition-all" />
              </div>

              <div className="mt-4 space-y-1">
                <span className="text-[11px] font-mono uppercase text-muted-foreground font-semibold">Follow & DM Us</span>
                <h3 className="font-heading text-xl uppercase tracking-wide">@_htownrugs_</h3>
                <p className="text-xs text-muted-foreground">
                  Check out our latest tufting work, behind-the-scenes clips & custom rug drops on Instagram.
                </p>
              </div>
            </div>
          </a>

          {/* Email Card */}
          <a
            href="mailto:htownrugs@gmail.com"
            className="kit-card p-6 rounded-2xl border border-border bg-card hover:border-accent transition-all block group flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between">
                <div className="w-12 h-12 rounded-xl bg-accent/10 border border-accent/20 text-accent flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Mail className="w-6 h-6" />
                </div>
                <ArrowRight className="w-5 h-5 text-muted-foreground group-hover:text-accent group-hover:translate-x-1 transition-all" />
              </div>

              <div className="mt-4 space-y-1">
                <span className="text-[11px] font-mono uppercase text-muted-foreground font-semibold">Direct Email</span>
                <h3 className="font-heading text-lg font-mono text-accent truncate">htownrugs@gmail.com</h3>
                <p className="text-xs text-muted-foreground">
                  Click to email us directly regarding custom price inquiries, vector artwork, or bulk orders.
                </p>
              </div>
            </div>
          </a>

          {/* Studio Response Time */}
          <div className="p-6 rounded-2xl border border-border bg-card/50 flex flex-col justify-between">
            <div className="space-y-2">
              <span className="text-xs font-mono uppercase text-muted-foreground font-semibold">Studio Response Time</span>
              <h3 className="font-heading text-xl uppercase tracking-wide">24 Hour Turnaround</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                We respond to all contact inquiries and Instagram DMs within 24 business hours.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
