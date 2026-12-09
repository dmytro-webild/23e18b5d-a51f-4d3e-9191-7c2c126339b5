import { Globe, Truck, ShieldCheck, Clock, PackageCheck } from "lucide-react";

const SHIPPING_CARDS = [
  {
    icon: Globe,
    title: "Worldwide Shipping Ready",
    desc: "We prepare all custom rug orders for worldwide delivery with full tracking and doorstep delivery.",
  },
  {
    icon: Clock,
    title: "Handcrafted Turnaround",
    desc: "Every tufted rug is custom crafted in 7–14 business days including hand-carving, backing application, and quality check.",
  },
  {
    icon: PackageCheck,
    title: "Protective Packaging",
    desc: "Every rug is carefully rolled, bubble-wrapped, and securely packaged to ensure it arrives in immaculate condition, ready to elevate your space.",
  },
  {
    icon: ShieldCheck,
    title: "Quality Craft Guarantee",
    desc: "Crafted with premium-quality yarn and reinforced with anti-slip backing, each rug is designed to deliver lasting durability, comfort, and timeliness quality.",
  },
];

const CARE_TIPS = [
  { title: "Gentle Vacuuming", detail: "Vacuum without the beater bar to keep tufted fibers crisp and fluffy." },
  { title: "Spot Cleaning", detail: "Blot spills immediately with clean water and mild soap. Never scrub harshly." },
  { title: "Non-Slip Backing", detail: "All H-Town rugs include built-in anti-slip felt cloth backing for floor protection." },
];

export default function ShippingInfoSection() {
  return (
    <section id="shipping" className="py-20 bg-transparent relative border-t border-border">
      <div className="w-[var(--container)] mx-auto px-4">
        {/* Section Header */}
        <div className="max-w-3xl mb-12">
          <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-accent mb-3">
            <Truck className="w-4 h-4" />
            <span>Worldwide Shipping & Craft Care</span>
          </div>
          <h2 className="font-heading text-[length:var(--text-h1)] uppercase leading-tight">
            Preparing Your Rug for Global Shipping
          </h2>
          <p className="mt-4 text-muted-foreground text-[length:var(--text-body-lg)] leading-relaxed">
            H-Town Rugs is built for custom rug orders worldwide. From our Houston studio to your doorstep, we handle every detail with care.
          </p>
        </div>

        {/* Shipping Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {SHIPPING_CARDS.map((card, i) => {
            const IconComp = card.icon;
            return (
              <div key={i} className="kit-card p-6 space-y-3 border border-border bg-card rounded-2xl">
                <div className="w-12 h-12 rounded-xl bg-accent/10 border border-accent/20 text-accent flex items-center justify-center">
                  <IconComp className="w-6 h-6" />
                </div>
                <h3 className="font-heading text-lg uppercase pt-1">{card.title}</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">{card.desc}</p>
              </div>
            );
          })}
        </div>

        {/* Tufted Rug Care & Maintenance Callout */}
        <div className="mt-12 kit-card p-8 rounded-2xl border border-border bg-card/60 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5 space-y-3">
            <span className="text-xs font-mono uppercase text-accent font-bold tracking-wider">Tufted Rug Maintenance</span>
            <h3 className="font-heading text-2xl uppercase">How to Care for Your Custom Rug</h3>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Our rugs are handcrafted with plush yarn and anti-slip backing designed for everyday display, gaming rooms, studios, and business entrances.
            </p>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-4">
            {CARE_TIPS.map((tip, idx) => (
              <div key={idx} className="p-4 rounded-xl bg-background border border-border space-y-1.5">
                <h4 className="font-heading text-sm uppercase text-accent">{tip.title}</h4>
                <p className="text-[11px] text-muted-foreground leading-relaxed">{tip.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
