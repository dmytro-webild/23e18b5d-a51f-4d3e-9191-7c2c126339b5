import { useState } from "react";
import { useCart } from "@/utils/useCart";
import { Check, Plus, Tag } from "lucide-react";

const PRODUCTS = [
  {
    id: "custom-tufted-rugs",
    categoryName: "Custom Tufted Rugs",
    tagline: "Handcrafted Art & Decorative Room Rugs",
    description: "Transform anime, character designs, pop culture art, or your own illustrations into plush, hand-tufted statement rugs.",
    badge: "Most Popular",
    image: "photo://custom tufted colorful handmade room rug anime art",
    features: [
      "100% Premium Blended Tufting Yarn",
      "Hand-carved detail line finish",
      "Durable anti-slip cloth backing",
      "Custom shape trimming & edge binding",
    ],
  },
  {
    id: "custom-logo-rugs",
    categoryName: "Custom Logo Rugs",
    tagline: "High-Impact Commercial & Brand Branding Rugs",
    description: "Precision hand-tufted brand logos for business entrances, recording studios, esports arenas, retail shops, and creators.",
    badge: "Ideal for Brands & Businesses",
    image: "photo://custom logo tufted rug corporate brand display",
    features: [
      "Vector-accurate logo line carving",
      "Heavy-duty commercial backing option",
      "Custom brand color matching",
      "Die-cut logo outline trimming",
    ],
  },
];

const AVAILABLE_SIZES = [
  { label: "Small", dimension: "2 ft × 2 ft", desc: "Doorways, desk mats & small accent spots" },
  { label: "Medium", dimension: "3 ft × 3 ft", desc: "Chair mats, gaming corners & bedrooms" },
  { label: "Large", dimension: "4 ft × 4 ft", desc: "Living room centerpieces & lounge rugs" },
  { label: "Custom Size", dimension: "ft × ft (Custom)", desc: "Full feature rug or oversized branding" },
];

export default function ProductsGrid() {
  const { addToCart } = useCart();
  const [selectedSizes, setSelectedSizes] = useState<{ [key: string]: string }>({
    "custom-tufted-rugs": "Medium: 3 ft × 3 ft",
    "custom-logo-rugs": "Medium: 3 ft × 3 ft",
  });

  const [addedCat, setAddedCat] = useState<string | null>(null);

  const handleSelectSize = (productId: string, sizeDimension: string, sizeLabel: string) => {
    setSelectedSizes((prev) => ({ ...prev, [productId]: `${sizeLabel}: ${sizeDimension}` }));
  };

  const handleAddProductToCart = (product: (typeof PRODUCTS)[0]) => {
    const size = selectedSizes[product.id] || "Medium: 3 ft × 3 ft";
    addToCart({
      category: product.categoryName,
      size: size,
      imageName: `${product.categoryName} Selection`,
      quantity: 1,
      price: "Price: Pending Quote",
    });

    setAddedCat(product.id);
    setTimeout(() => setAddedCat(null), 2500);
  };

  return (
    <section id="products" className="py-20 bg-background relative border-t border-border">
      <div className="w-[var(--container)] mx-auto px-4">
        {/* Section Title */}
        <div className="max-w-3xl mb-14">
          <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-accent mb-3">
            <Tag className="w-4 h-4" />
            <span>Product Sizes & Specifications</span>
          </div>
          <h2 className="font-heading text-[length:var(--text-h1)] uppercase leading-tight">
            Custom Tufted & Logo Rugs
          </h2>
          <p className="mt-4 text-muted-foreground text-[length:var(--text-body-lg)] leading-relaxed">
            Select from our custom tufted & logo rug categories and pick from 4 available sizes below to configure your order specs.
          </p>
        </div>

        {/* Product Category Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {PRODUCTS.map((prod) => (
            <div
              key={prod.id}
              className="kit-card rounded-2xl overflow-hidden border border-border bg-card flex flex-col justify-between"
            >
              <div>
                {/* Image & Header */}
                <div className="relative h-64 sm:h-72 overflow-hidden border-b border-border bg-black/20">
                  <img
                    src={prod.image}
                    alt={prod.categoryName}
                    className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="font-mono text-xs uppercase font-bold px-3 py-1 rounded-full bg-accent text-accent-foreground shadow-lg">
                      {prod.badge}
                    </span>
                  </div>
                </div>

                <div className="p-6 sm:p-8 space-y-6">
                  <div>
                    <h3 className="font-heading text-2xl uppercase tracking-wide">{prod.categoryName}</h3>
                    <p className="text-xs font-mono text-accent font-semibold mt-1">{prod.tagline}</p>
                    <p className="text-sm text-muted-foreground mt-3 leading-relaxed">{prod.description}</p>
                  </div>

                  {/* Size Selector */}
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <label className="font-mono text-xs uppercase font-bold text-foreground">
                        Select Rug Size:
                      </label>
                      <span className="text-xs font-mono text-accent">4 Sizes Available</span>
                    </div>

                    <div className="grid grid-cols-2 gap-2.5">
                      {AVAILABLE_SIZES.map((sz) => {
                        const fullSizeKey = `${sz.label}: ${sz.dimension}`;
                        const isSelected = selectedSizes[prod.id] === fullSizeKey;

                        return (
                          <button
                            key={sz.label}
                            type="button"
                            onClick={() => handleSelectSize(prod.id, sz.dimension, sz.label)}
                            className={`p-3 rounded-xl text-left border transition-all ${
                              isSelected
                                ? "border-accent bg-accent/10 ring-2 ring-accent"
                                : "border-border bg-background hover:border-accent/40"
                            }`}
                          >
                            <div className="flex items-center justify-between">
                              <span className="font-heading uppercase text-xs font-bold">{sz.label}</span>
                              {isSelected && <Check className="w-3.5 h-3.5 text-accent" />}
                            </div>
                            <div className="font-mono text-xs text-accent font-semibold mt-0.5">{sz.dimension}</div>
                            <div className="text-[10px] text-muted-foreground mt-1 truncate">{sz.desc}</div>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Features List */}
                  <div className="space-y-2 pt-2 border-t border-border/40">
                    <span className="text-xs font-mono uppercase text-muted-foreground font-bold">Craft Highlights:</span>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-muted-foreground">
                      {prod.features.map((feat, i) => (
                        <li key={i} className="flex items-center gap-1.5">
                          <Check className="w-3.5 h-3.5 text-accent shrink-0" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              {/* Price & Action */}
              <div className="p-6 sm:p-8 bg-background border-t border-border flex items-center justify-between gap-4">
                <div>
                  <span className="text-[11px] font-mono text-muted-foreground uppercase block">Product Price</span>
                  <span className="font-mono text-xs font-bold px-2.5 py-1 rounded bg-muted border border-border text-foreground">
                    Price: Set by Quote
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => handleAddProductToCart(prod)}
                  className="btn-primary py-3 px-5 uppercase text-xs font-semibold flex items-center gap-2"
                >
                  {addedCat === prod.id ? (
                    <>
                      <Check className="w-4 h-4 text-accent-foreground" />
                      <span>Added to Cart</span>
                    </>
                  ) : (
                    <>
                      <Plus className="w-4 h-4" />
                      <span>Configure & Order</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
