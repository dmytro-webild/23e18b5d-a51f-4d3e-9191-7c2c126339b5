import { Instagram, Mail, Send, ArrowRight, MessageSquare } from "lucide-react";
import { useSiteForm } from "@/components/kit/submitForm";

export default function ContactUsSection() {
  const form = useSiteForm();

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
            Have a question about custom tufted rugs, size options, bulk orders, or logo design specs? Send us a message or reach out on Instagram.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Direct Contact Cards (Instagram & Email) */}
          <div className="lg:col-span-4 space-y-6">
            {/* Instagram Card */}
            <a
              href="https://www.instagram.com/htownrugs/"
              target="_blank"
              rel="noopener noreferrer"
              className="kit-card p-6 rounded-2xl border border-border bg-card hover:border-accent transition-all block group"
            >
              <div className="flex items-center justify-between">
                <div className="w-12 h-12 rounded-xl bg-accent/10 border border-accent/20 text-accent flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Instagram className="w-6 h-6" />
                </div>
                <ArrowRight className="w-5 h-5 text-muted-foreground group-hover:text-accent group-hover:translate-x-1 transition-all" />
              </div>

              <div className="mt-4 space-y-1">
                <span className="text-[11px] font-mono uppercase text-muted-foreground font-semibold">Follow & DM Us</span>
                <h3 className="font-heading text-xl uppercase tracking-wide">@htownrugs</h3>
                <p className="text-xs text-muted-foreground">
                  Check out our latest tufting work, behind-the-scenes clips & custom rug drops on Instagram.
                </p>
              </div>
            </a>

            {/* Email Card */}
            <a
              href="mailto:htownrugs@gmail.com"
              className="kit-card p-6 rounded-2xl border border-border bg-card hover:border-accent transition-all block group"
            >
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
            </a>

            <div className="p-6 rounded-2xl border border-border bg-card/50 space-y-2">
              <span className="text-xs font-mono uppercase text-muted-foreground font-semibold">Studio Response Time</span>
              <p className="text-xs text-muted-foreground leading-relaxed">
                We respond to all contact inquiries and Instagram DMs within 24 business hours.
              </p>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-8">
            <div className="kit-card p-6 sm:p-8 rounded-2xl border border-border bg-card">
              <div className="border-b border-border pb-4 mb-6">
                <h3 className="font-heading text-2xl uppercase">Send Us a Direct Message</h3>
                <p className="text-xs text-muted-foreground font-mono mt-1">
                  Enter your details below and we will get back to you promptly.
                </p>
              </div>

              <form onSubmit={form.onSubmit} className="space-y-5">
                {form.honeypot}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-mono uppercase mb-1.5 text-foreground">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      placeholder="Jane Smith"
                      className="w-full px-4 py-3 rounded-xl border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-accent"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono uppercase mb-1.5 text-foreground">
                      Your Email *
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      placeholder="jane@example.com"
                      className="w-full px-4 py-3 rounded-xl border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-accent"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-mono uppercase mb-1.5 text-foreground">
                    Message / Custom Request Details *
                  </label>
                  <textarea
                    name="message"
                    rows={5}
                    required
                    placeholder="Tell us about the rug you're looking for, artwork design ideas, desired size, or general questions..."
                    className="w-full px-4 py-3 rounded-xl border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-accent"
                  />
                </div>

                <div className="flex items-center justify-between pt-2">
                  <span className="text-[11px] font-mono text-muted-foreground">
                    * Directly delivered to htownrugs@gmail.com
                  </span>

                  <button
                    type="submit"
                    disabled={form.sending || form.sent}
                    className="btn-primary py-3 px-6 uppercase text-xs font-semibold flex items-center gap-2"
                  >
                    {form.sent ? (
                      <span>Message Sent!</span>
                    ) : form.sending ? (
                      <span>Sending...</span>
                    ) : (
                      <>
                        <span>Send Message</span>
                        <Send className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
