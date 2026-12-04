import React, { useState } from "react";
import { useCart } from "@/utils/useCart";
import { Upload, Check, Sparkles, ShieldCheck, ArrowRight } from "lucide-react";

const CATEGORIES = [
  {
    id: "Custom Tufted Rugs",
    name: "Custom Tufted Rugs",
    description: "Anime, characters, abstract art, pop culture, and bespoke interior room rugs.",
    badge: "Popular for Homes & Decor",
    image: "photo://custom tufted colorful handmade room rug anime art",
  },
  {
    id: "Custom Logo Rugs",
    name: "Custom Logo Rugs",
    description: "Business branding, company logos, esports teams, studios, and commercial spaces.",
    badge: "Ideal for Brands & Studios",
    image: "photo://custom logo tufted rug corporate brand display",
  },
];

const SIZES = [
  { id: "Small: 2 ft × 2 ft", label: "Small", dimensions: "2 ft × 2 ft", desc: "Perfect for accents, desks, small nooks" },
  { id: "Medium: 3 ft × 3 ft", label: "Medium", dimensions: "3 ft × 3 ft", desc: "Great for doorways, gaming setups, chairs" },
  { id: "Large: 4 ft × 4 ft", label: "Large", dimensions: "4 ft × 4 ft", desc: "Statement centerpiece for living & bedroom" },
  { id: "Custom Size: 5 ft × 6 ft", label: "Custom Size", dimensions: "5 ft × 6 ft", desc: "Extra large feature rug or wide logo format" },
];

export default function RugCustomizer() {
  const { addToCart } = useCart();

  const [selectedCategory, setSelectedCategory] = useState("Custom Tufted Rugs");
  const [selectedSize, setSelectedSize] = useState("Medium: 3 ft × 3 ft");
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [notes, setNotes] = useState("");
  const [addedNotice, setAddedNotice] = useState(false);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setUploadedFile(file);
      const url = URL.createObjectURL(file);
      setPreviewUrl(url);
    }
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    const file = e.dataTransfer.files?.[0];
    if (file) {
      setUploadedFile(file);
      const url = URL.createObjectURL(file);
      setPreviewUrl(url);
    }
  };

  const handleAddToCart = (e: React.FormEvent) => {
    e.preventDefault();
    addToCart({
      category: selectedCategory,
      size: selectedSize,
      imageName: uploadedFile ? uploadedFile.name : "Customer Reference Upload",
      imagePreview: previewUrl ?? undefined,
      notes,
      quantity: 1,
      price: "Price: Pending Quote",
    });

    setAddedNotice(true);
    setTimeout(() => setAddedNotice(false), 2500);
  };

  return (
    <section id="customizer" className="py-20 bg-background relative overflow-hidden border-t border-border">
      <div className="w-[var(--container)] mx-auto px-4">
        {/* Section Header */}
        <div className="max-w-3xl mb-12">
          <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-accent mb-3">
            <Sparkles className="w-4 h-4" />
            <span>Interactive Rug Studio</span>
          </div>
          <h2 className="font-heading text-[length:var(--text-h1)] uppercase leading-tight">
            Design & Upload Your Custom Rug
          </h2>
          <p className="mt-4 text-muted-foreground text-[length:var(--text-body-lg)] leading-relaxed">
            Select your rug category, pick from our standard or custom sizes, and upload your design, logo, or artwork reference.
          </p>
        </div>

        <form onSubmit={handleAddToCart} className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Main Controls (Step 1, 2, 3) */}
          <div className="lg:col-span-7 space-y-8">
            {/* Step 1: Category */}
            <div className="kit-card p-6 space-y-4">
              <div className="flex items-center gap-2 font-heading text-lg uppercase">
                <span className="w-7 h-7 rounded-full bg-accent text-accent-foreground font-mono text-sm flex items-center justify-center font-bold">
                  1
                </span>
                <h3>Select Rug Category</h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {CATEGORIES.map((cat) => {
                  const isSelected = selectedCategory === cat.id;
                  return (
                    <div
                      key={cat.id}
                      onClick={() => setSelectedCategory(cat.id)}
                      className={`p-4 rounded-xl border transition-all cursor-pointer flex flex-col justify-between space-y-3 ${
                        isSelected
                          ? "border-accent bg-accent/10 ring-2 ring-accent"
                          : "border-border bg-card hover:border-accent/50"
                      }`}
                    >
                      <div>
                        <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-muted text-muted-foreground font-semibold">
                          {cat.badge}
                        </span>
                        <h4 className="font-heading text-base uppercase mt-2">{cat.name}</h4>
                        <p className="text-xs text-muted-foreground mt-1 leading-relaxed">{cat.description}</p>
                      </div>
                      <div className="flex items-center justify-between pt-2 border-t border-border/40 text-xs">
                        <span className="font-mono text-accent font-semibold">{isSelected ? "Selected" : "Select Category"}</span>
                        {isSelected && <Check className="w-4 h-4 text-accent" />}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Step 2: Rug Sizes */}
            <div className="kit-card p-6 space-y-4">
              <div className="flex items-center gap-2 font-heading text-lg uppercase">
                <span className="w-7 h-7 rounded-full bg-accent text-accent-foreground font-mono text-sm flex items-center justify-center font-bold">
                  2
                </span>
                <h3>Select Rug Size</h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {SIZES.map((sz) => {
                  const isSelected = selectedSize === sz.id;
                  return (
                    <div
                      key={sz.id}
                      onClick={() => setSelectedSize(sz.id)}
                      className={`p-3.5 rounded-xl border transition-all cursor-pointer ${
                        isSelected
                          ? "border-accent bg-accent/10 ring-2 ring-accent"
                          : "border-border bg-card hover:border-accent/50"
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-heading uppercase text-sm">{sz.label}</span>
                        <span className="font-mono text-xs text-accent font-bold px-2 py-0.5 bg-accent/20 rounded">
                          {sz.dimensions}
                        </span>
                      </div>
                      <p className="text-xs text-muted-foreground mt-1.5">{sz.desc}</p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Step 3: Custom Design Upload */}
            <div className="kit-card p-6 space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 font-heading text-lg uppercase">
                  <span className="w-7 h-7 rounded-full bg-accent text-accent-foreground font-mono text-sm flex items-center justify-center font-bold">
                    3
                  </span>
                  <h3>Upload Design or Logo Reference</h3>
                </div>
                <span className="text-xs font-mono text-muted-foreground">PNG, JPG, SVG, WEBP</span>
              </div>

              <div
                onDragOver={(e) => e.preventDefault()}
                onDrop={handleDrop}
                className="border-2 border-dashed border-border hover:border-accent/70 rounded-2xl p-6 text-center bg-card/40 transition-colors cursor-pointer relative"
              >
                <input
                  type="file"
                  accept="image/*,.pdf,.svg"
                  onChange={handleFileUpload}
                  className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
                />

                {previewUrl ? (
                  <div className="space-y-3">
                    <img
                      src={previewUrl}
                      alt="Uploaded artwork preview"
                      className="w-32 h-32 object-cover rounded-xl mx-auto border border-border shadow-md"
                    />
                    <div>
                      <p className="font-mono text-xs font-bold text-foreground truncate max-w-xs mx-auto">
                        {uploadedFile?.name}
                      </p>
                      <p className="text-xs text-accent mt-0.5 font-medium">Click or drag to replace image file</p>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-3">
                    <div className="w-14 h-14 rounded-full bg-accent/10 border border-accent/30 text-accent flex items-center justify-center mx-auto">
                      <Upload className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="font-heading text-base uppercase">Drop your image here, or click to browse</p>
                      <p className="text-xs text-muted-foreground mt-1">
                        Upload your logo, character graphic, fan art, or room design sketch.
                      </p>
                    </div>
                  </div>
                )}
              </div>

              {/* Notes */}
              <div>
                <label className="block text-xs font-mono uppercase mb-1 text-muted-foreground">
                  Custom Instructions / Color & Shape Notes (Optional)
                </label>
                <textarea
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="e.g. Die-cut custom shape around outer edges, high-contrast black borders, heavy non-slip backing..."
                  className="w-full px-3.5 py-2.5 rounded-lg border border-border bg-card text-xs focus:outline-none focus:ring-2 focus:ring-accent"
                />
              </div>
            </div>
          </div>

          {/* Right Column: Order Summary Card */}
          <div className="lg:col-span-5 sticky top-24">
            <div className="kit-card p-6 space-y-6 border border-border bg-card">
              <div className="border-b border-border pb-4">
                <span className="text-xs font-mono uppercase tracking-widest text-accent">Rug Order Summary</span>
                <h3 className="font-heading text-2xl uppercase mt-1">Custom Tufted Spec</h3>
              </div>

              <div className="space-y-3 text-sm">
                <div className="flex justify-between items-center py-2 border-b border-border/40">
                  <span className="text-muted-foreground font-mono text-xs uppercase">Rug Category</span>
                  <span className="font-bold uppercase text-foreground">{selectedCategory}</span>
                </div>

                <div className="flex justify-between items-center py-2 border-b border-border/40">
                  <span className="text-muted-foreground font-mono text-xs uppercase">Selected Size</span>
                  <span className="font-mono text-xs font-bold text-accent bg-accent/10 px-2.5 py-1 rounded">
                    {selectedSize}
                  </span>
                </div>

                <div className="flex justify-between items-center py-2 border-b border-border/40">
                  <span className="text-muted-foreground font-mono text-xs uppercase">Artwork Reference</span>
                  <span className="text-xs font-mono text-foreground font-medium truncate max-w-[180px]">
                    {uploadedFile ? uploadedFile.name : "Default Design Upload"}
                  </span>
                </div>

                <div className="flex justify-between items-center py-2 border-b border-border/40">
                  <span className="text-muted-foreground font-mono text-xs uppercase">Est. Price</span>
                  <span className="font-mono text-xs text-muted-foreground bg-muted px-2.5 py-1 rounded border border-border">
                    Price: Pending Quote
                  </span>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-muted/60 border border-border text-xs space-y-2">
                <div className="flex items-center gap-1.5 font-semibold text-foreground">
                  <ShieldCheck className="w-4 h-4 text-accent" />
                  <span>Price Setup Guarantee</span>
                </div>
                <p className="text-muted-foreground leading-relaxed text-[11px]">
                  All product prices are left editable so H-Town Rugs can assign final custom pricing after inspecting your artwork complexity and size details.
                </p>
              </div>

              <button
                type="submit"
                className="btn-primary w-full py-3.5 justify-center text-sm uppercase tracking-wider font-semibold flex items-center gap-2"
              >
                {addedNotice ? (
                  <>
                    <Check className="w-5 h-5 text-accent-foreground" />
                    <span>Added to Cart!</span>
                  </>
                ) : (
                  <>
                    <span>Add Design to Cart</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </div>
          </div>
        </form>
      </div>
    </section>
  );
}
